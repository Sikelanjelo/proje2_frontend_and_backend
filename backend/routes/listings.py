from fastapi import APIRouter, HTTPException, Depends, Query, status
from typing import List, Optional
from datetime import date
from models.listing import (
    Listing, 
    ListingCreate, 
    ListingUpdate, 
    ListingResponse,
    ListingSearch,
    ListingHost
)
from models.user import User
from utils.auth import get_current_user, get_current_user_optional
from utils.helpers import search_listings_query, paginate_results, calculate_nights
from database import get_database, convert_mongo_document
from bson import ObjectId

router = APIRouter(prefix="/api/listings", tags=["Listings"])

@router.get("", response_model=List[ListingResponse])
async def get_listings(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    location: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    guests: Optional[int] = None,
    amenities: Optional[str] = None,  # Comma-separated amenities
    property_type: Optional[str] = None,
    current_user: Optional[User] = Depends(get_current_user_optional)
):
    """Get listings with optional filtering."""
    db = get_database()
    
    # Parse amenities
    amenities_list = amenities.split(",") if amenities else None
    
    # Build query
    query = search_listings_query(
        location=location,
        min_price=min_price,
        max_price=max_price,
        guests=guests,
        amenities=amenities_list,
        property_type=property_type
    )
    
    # Pagination
    skip, limit_value = paginate_results(page, limit)
    
    # Execute query
    cursor = db.listings.find(query).skip(skip).limit(limit_value)
    listings = await cursor.to_list(length=limit_value)
    
    # Convert and enrich listings
    result = []
    for listing_doc in listings:
        listing_doc = convert_mongo_document(listing_doc)
        
        # Get host information
        host_doc = await db.users.find_one({"_id": ObjectId(listing_doc["host_id"])})
        if host_doc:
            listing_doc["host"] = ListingHost(
                id=str(host_doc["_id"]),
                name=f"{host_doc['first_name']} {host_doc['last_name']}",
                avatar=host_doc.get("avatar"),
                is_superhost=host_doc.get("is_superhost", False)
            ).dict()
        
        result.append(ListingResponse(**listing_doc))
    
    return result

@router.get("/search", response_model=List[ListingResponse])
async def search_listings(
    location: Optional[str] = Query(None),
    checkin: Optional[date] = Query(None),
    checkout: Optional[date] = Query(None),
    adults: int = Query(1, ge=1),
    children: int = Query(0, ge=0),
    infants: int = Query(0, ge=0),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    current_user: Optional[User] = Depends(get_current_user_optional)
):
    """Search listings with specific parameters."""
    db = get_database()
    
    # Build base query
    query = {"is_active": True}
    
    # Location search
    if location:
        query["$or"] = [
            {"location": {"$regex": location, "$options": "i"}},
            {"title": {"$regex": location, "$options": "i"}}
        ]
    
    # Guest capacity
    total_guests = adults + children
    if total_guests > 0:
        query["guests"] = {"$gte": total_guests}
    
    # Date availability (simplified - in production you'd check booking conflicts)
    if checkin and checkout:
        # For now, just ensure the dates are valid
        if checkin >= checkout:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Check-in date must be before check-out date"
            )
    
    # Pagination
    skip, limit_value = paginate_results(page, limit)
    
    # Execute query
    cursor = db.listings.find(query).skip(skip).limit(limit_value)
    listings = await cursor.to_list(length=limit_value)
    
    # Convert and enrich listings
    result = []
    for listing_doc in listings:
        listing_doc = convert_mongo_document(listing_doc)
        
        # Get host information
        host_doc = await db.users.find_one({"_id": ObjectId(listing_doc["host_id"])})
        if host_doc:
            listing_doc["host"] = ListingHost(
                id=str(host_doc["_id"]),
                name=f"{host_doc['first_name']} {host_doc['last_name']}",
                avatar=host_doc.get("avatar"),
                is_superhost=host_doc.get("is_superhost", False)
            ).dict()
        
        result.append(ListingResponse(**listing_doc))
    
    return result

@router.get("/{listing_id}", response_model=ListingResponse)
async def get_listing(
    listing_id: str,
    current_user: Optional[User] = Depends(get_current_user_optional)
):
    """Get specific listing by ID."""
    db = get_database()
    
    # Find listing
    try:
        listing_doc = await db.listings.find_one({"_id": ObjectId(listing_id)})
    except:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid listing ID"
        )
    
    if not listing_doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Listing not found"
        )
    
    listing_doc = convert_mongo_document(listing_doc)
    
    # Get host information
    host_doc = await db.users.find_one({"_id": ObjectId(listing_doc["host_id"])})
    if host_doc:
        listing_doc["host"] = ListingHost(
            id=str(host_doc["_id"]),
            name=f"{host_doc['first_name']} {host_doc['last_name']}",
            avatar=host_doc.get("avatar"),
            is_superhost=host_doc.get("is_superhost", False)
        ).dict()
    
    return ListingResponse(**listing_doc)

@router.post("", response_model=ListingResponse)
async def create_listing(
    listing_data: ListingCreate,
    current_user: User = Depends(get_current_user)
):
    """Create a new listing (hosts only)."""
    db = get_database()
    
    # Mark user as host
    await db.users.update_one(
        {"_id": ObjectId(current_user.id)},
        {"$set": {"is_host": True}}
    )
    
    # Create listing
    new_listing = Listing(
        **listing_data.dict(),
        host_id=current_user.id
    )
    
    # Insert listing into database
    listing_dict = new_listing.dict()
    listing_dict["_id"] = ObjectId(new_listing.id)
    del listing_dict["id"]
    
    await db.listings.insert_one(listing_dict)
    
    # Return listing with host info
    listing_dict = convert_mongo_document(listing_dict)
    listing_dict["host"] = ListingHost(
        id=current_user.id,
        name=f"{current_user.first_name} {current_user.last_name}",
        avatar=current_user.avatar,
        is_superhost=current_user.is_superhost
    ).dict()
    
    return ListingResponse(**listing_dict)

@router.put("/{listing_id}", response_model=ListingResponse)
async def update_listing(
    listing_id: str,
    listing_update: ListingUpdate,
    current_user: User = Depends(get_current_user)
):
    """Update listing (host only)."""
    db = get_database()
    
    # Find listing and verify ownership
    try:
        listing_doc = await db.listings.find_one({"_id": ObjectId(listing_id)})
    except:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid listing ID"
        )
    
    if not listing_doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Listing not found"
        )
    
    if listing_doc["host_id"] != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this listing"
        )
    
    # Prepare update data
    update_data = {k: v for k, v in listing_update.dict().items() if v is not None}
    
    if not update_data:
        listing_doc = convert_mongo_document(listing_doc)
        return ListingResponse(**listing_doc)
    
    # Update listing
    await db.listings.update_one(
        {"_id": ObjectId(listing_id)},
        {"$set": update_data}
    )
    
    # Get updated listing
    updated_listing_doc = await db.listings.find_one({"_id": ObjectId(listing_id)})
    updated_listing_doc = convert_mongo_document(updated_listing_doc)
    
    # Add host info
    updated_listing_doc["host"] = ListingHost(
        id=current_user.id,
        name=f"{current_user.first_name} {current_user.last_name}",
        avatar=current_user.avatar,
        is_superhost=current_user.is_superhost
    ).dict()
    
    return ListingResponse(**updated_listing_doc)

@router.delete("/{listing_id}")
async def delete_listing(
    listing_id: str,
    current_user: User = Depends(get_current_user)
):
    """Delete listing (host only)."""
    db = get_database()
    
    # Find listing and verify ownership
    try:
        listing_doc = await db.listings.find_one({"_id": ObjectId(listing_id)})
    except:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid listing ID"
        )
    
    if not listing_doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Listing not found"
        )
    
    if listing_doc["host_id"] != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this listing"
        )
    
    # Delete listing
    await db.listings.delete_one({"_id": ObjectId(listing_id)})
    
    return {"message": "Listing deleted successfully"}