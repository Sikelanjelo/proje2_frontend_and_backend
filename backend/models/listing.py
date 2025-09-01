from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime, date
from bson import ObjectId

class Coordinates(BaseModel):
    latitude: float
    longitude: float

class ListingHost(BaseModel):
    id: str
    name: str
    avatar: Optional[str] = None
    is_superhost: bool = False

class Listing(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()))
    title: str
    description: str
    type: str  # "Entire villa", "Private room", etc.
    location: str
    images: List[str] = []
    price: float
    guests: int
    bedrooms: int
    bathrooms: int
    amenities: List[str] = []
    host_id: str
    host: Optional[ListingHost] = None
    rating: float = 0.0
    review_count: int = 0
    coordinates: Optional[Coordinates] = None
    rules: List[str] = []
    availability: List[date] = []
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            ObjectId: str,
            datetime: lambda dt: dt.isoformat(),
            date: lambda d: d.isoformat()
        }

class ListingCreate(BaseModel):
    title: str
    description: str
    type: str
    location: str
    images: List[str] = []
    price: float
    guests: int
    bedrooms: int
    bathrooms: int
    amenities: List[str] = []
    rules: List[str] = []
    coordinates: Optional[Coordinates] = None

class ListingUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    type: Optional[str] = None
    location: Optional[str] = None
    images: Optional[List[str]] = None
    price: Optional[float] = None
    guests: Optional[int] = None
    bedrooms: Optional[int] = None
    bathrooms: Optional[int] = None
    amenities: Optional[List[str]] = None
    rules: Optional[List[str]] = None
    coordinates: Optional[Coordinates] = None
    is_active: Optional[bool] = None

class ListingSearch(BaseModel):
    location: Optional[str] = None
    checkin: Optional[date] = None
    checkout: Optional[date] = None
    adults: int = 1
    children: int = 0
    infants: int = 0
    min_price: Optional[float] = None
    max_price: Optional[float] = None
    amenities: Optional[List[str]] = None
    property_type: Optional[str] = None

class ListingResponse(BaseModel):
    id: str
    title: str
    description: str
    type: str
    location: str
    images: List[str]
    price: float
    guests: int
    bedrooms: int
    bathrooms: int
    amenities: List[str]
    host: ListingHost
    rating: float
    review_count: int
    coordinates: Optional[Coordinates] = None
    rules: List[str]
    is_active: bool
    created_at: datetime