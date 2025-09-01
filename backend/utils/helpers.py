from typing import List, Optional
from datetime import datetime, date
import re

def validate_email(email: str) -> bool:
    """Validate email format."""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def validate_phone(phone: str) -> bool:
    """Validate phone number format."""
    # Simple validation - adjust as needed
    pattern = r'^\+?[\d\s\-\(\)]{10,15}$'
    return re.match(pattern, phone) is not None

def calculate_nights(check_in: date, check_out: date) -> int:
    """Calculate number of nights between dates."""
    return (check_out - check_in).days

def calculate_booking_total(
    price_per_night: float, 
    nights: int, 
    service_fee_rate: float = 0.14,
    cleaning_fee: float = 75.0
) -> dict:
    """Calculate booking total with fees."""
    subtotal = price_per_night * nights
    service_fee = round(subtotal * service_fee_rate, 2)
    total = subtotal + service_fee + cleaning_fee
    
    return {
        "subtotal": subtotal,
        "service_fee": service_fee,
        "cleaning_fee": cleaning_fee,
        "total": total
    }

def format_user_name(first_name: str, last_name: str) -> str:
    """Format user's full name."""
    return f"{first_name} {last_name}".strip()

def generate_listing_slug(title: str) -> str:
    """Generate URL-friendly slug from listing title."""
    # Convert to lowercase and replace spaces with hyphens
    slug = re.sub(r'[^\w\s-]', '', title.lower())
    slug = re.sub(r'[-\s]+', '-', slug)
    return slug.strip('-')

def filter_amenities(amenities: List[str]) -> List[str]:
    """Filter and validate amenities list."""
    valid_amenities = [
        "WiFi", "Kitchen", "Parking", "Pool", "Hot tub", "Gym", 
        "Air conditioning", "Heating", "Washer", "Dryer", "TV",
        "Workspace", "Fireplace", "Piano", "Ocean view", "Mountain view",
        "Pets allowed", "Smoking allowed", "Events allowed"
    ]
    
    return [amenity for amenity in amenities if amenity in valid_amenities]

def search_listings_query(
    location: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    guests: Optional[int] = None,
    amenities: Optional[List[str]] = None,
    property_type: Optional[str] = None
) -> dict:
    """Build MongoDB query for listing search."""
    query = {"is_active": True}
    
    if location:
        # Text search on location and title
        query["$text"] = {"$search": location}
    
    if min_price is not None or max_price is not None:
        price_filter = {}
        if min_price is not None:
            price_filter["$gte"] = min_price
        if max_price is not None:
            price_filter["$lte"] = max_price
        query["price"] = price_filter
    
    if guests:
        query["guests"] = {"$gte": guests}
    
    if amenities:
        query["amenities"] = {"$all": amenities}
    
    if property_type:
        query["type"] = {"$regex": property_type, "$options": "i"}
    
    return query

def paginate_results(page: int = 1, limit: int = 20) -> tuple:
    """Calculate skip and limit for pagination."""
    skip = (page - 1) * limit
    return skip, limit