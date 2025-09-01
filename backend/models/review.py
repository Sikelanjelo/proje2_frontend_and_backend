from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from bson import ObjectId

class ReviewerInfo(BaseModel):
    id: str
    name: str
    avatar: Optional[str] = None

class Review(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()))
    listing_id: str
    booking_id: str
    reviewer_id: str
    reviewer: Optional[ReviewerInfo] = None
    rating: int = Field(..., ge=1, le=5)  # 1-5 stars
    text: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            ObjectId: str,
            datetime: lambda dt: dt.isoformat()
        }

class ReviewCreate(BaseModel):
    rating: int = Field(..., ge=1, le=5)
    text: str

class ReviewResponse(BaseModel):
    id: str
    listing_id: str
    booking_id: str
    reviewer: ReviewerInfo
    rating: int
    text: str
    created_at: datetime