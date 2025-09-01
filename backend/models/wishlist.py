from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class WishlistListing(BaseModel):
    id: str
    title: str
    location: str
    price: float
    image: Optional[str] = None

class Wishlist(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()))
    name: str
    user_id: str
    listing_ids: List[str] = []
    listings: List[WishlistListing] = []
    is_public: bool = True
    collaborators: List[str] = []  # User IDs
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            ObjectId: str,
            datetime: lambda dt: dt.isoformat()
        }

class WishlistCreate(BaseModel):
    name: str
    is_public: bool = True

class WishlistUpdate(BaseModel):
    name: Optional[str] = None
    is_public: Optional[bool] = None

class WishlistResponse(BaseModel):
    id: str
    name: str
    user_id: str
    listings: List[WishlistListing]
    is_public: bool
    collaborators: List[str]
    created_at: datetime
    updated_at: datetime