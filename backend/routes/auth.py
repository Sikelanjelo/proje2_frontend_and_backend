from fastapi import APIRouter, HTTPException, Depends, status
from datetime import datetime, timedelta
from models.user import User, UserCreate, UserLogin, UserResponse, UserUpdate
from utils.auth import (
    get_password_hash, 
    verify_password, 
    create_access_token, 
    get_current_user
)
from database import get_database, convert_mongo_document
from bson import ObjectId

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/register", response_model=dict)
async def register_user(user_data: UserCreate):
    """Register a new user."""
    db = get_database()
    
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash password and create user
    hashed_password = get_password_hash(user_data.password)
    
    new_user = User(
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        email=user_data.email,
        phone=user_data.phone,
        password_hash=hashed_password,
        bio=user_data.bio,
        location=user_data.location
    )
    
    # Insert user into database
    user_dict = new_user.dict()
    user_dict["_id"] = ObjectId(new_user.id)
    del user_dict["id"]
    
    await db.users.insert_one(user_dict)
    
    # Create access token
    access_token = create_access_token(
        data={"sub": new_user.id, "email": new_user.email}
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": UserResponse(**new_user.dict())
    }

@router.post("/login", response_model=dict)
async def login_user(login_data: UserLogin):
    """Login user."""
    db = get_database()
    
    # Find user by email
    user_doc = await db.users.find_one({"email": login_data.email})
    if not user_doc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Verify password
    if not verify_password(login_data.password, user_doc["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Update last login
    await db.users.update_one(
        {"_id": user_doc["_id"]},
        {"$set": {"last_login": datetime.utcnow()}}
    )
    
    # Create access token
    access_token = create_access_token(
        data={"sub": str(user_doc["_id"]), "email": user_doc["email"]}
    )
    
    # Convert user document for response
    user_doc = convert_mongo_document(user_doc)
    user_response = UserResponse(**user_doc)
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_response
    }

@router.post("/logout")
async def logout_user(current_user: User = Depends(get_current_user)):
    """Logout user (client should remove token)."""
    return {"message": "Successfully logged out"}

@router.get("/me", response_model=UserResponse)
async def get_current_user_profile(current_user: User = Depends(get_current_user)):
    """Get current user profile."""
    return UserResponse(**current_user.dict())

@router.put("/me", response_model=UserResponse)
async def update_user_profile(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user)
):
    """Update current user profile."""
    db = get_database()
    
    # Prepare update data (only include non-None fields)
    update_data = {k: v for k, v in user_update.dict().items() if v is not None}
    
    if not update_data:
        return UserResponse(**current_user.dict())
    
    update_data["updated_at"] = datetime.utcnow()
    
    # Update user in database
    await db.users.update_one(
        {"_id": ObjectId(current_user.id)},
        {"$set": update_data}
    )
    
    # Get updated user
    updated_user_doc = await db.users.find_one({"_id": ObjectId(current_user.id)})
    updated_user_doc = convert_mongo_document(updated_user_doc)
    
    return UserResponse(**updated_user_doc)

@router.post("/verify-email")
async def verify_email(current_user: User = Depends(get_current_user)):
    """Verify user's email address."""
    db = get_database()
    
    await db.users.update_one(
        {"_id": ObjectId(current_user.id)},
        {"$set": {"verified.email": True}}
    )
    
    return {"message": "Email verified successfully"}

@router.post("/verify-phone")
async def verify_phone(current_user: User = Depends(get_current_user)):
    """Verify user's phone number."""
    db = get_database()
    
    await db.users.update_one(
        {"_id": ObjectId(current_user.id)},
        {"$set": {"verified.phone": True}}
    )
    
    return {"message": "Phone verified successfully"}