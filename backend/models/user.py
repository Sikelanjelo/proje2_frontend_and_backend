from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class UserStats(BaseModel):
    trips: int = 0
    reviews: int = 0
    rating: float = 0.0
    years_hosting: int = 0

class UserVerified(BaseModel):
    email: bool = False
    phone: bool = False
    identity: bool = False

class User(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()))
    first_name: str
    last_name: str
    email: EmailStr
    phone: Optional[str] = None
    password_hash: str
    bio: Optional[str] = None
    location: Optional[str] = None
    avatar: Optional[str] = None
    verified: UserVerified = UserVerified()
    is_host: bool = False
    is_superhost: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_login: Optional[datetime] = None
    stats: UserStats = UserStats()

    class Config:
        json_encoders = {
            ObjectId: str,
            datetime: lambda dt: dt.isoformat()
        }

class UserCreate(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: Optional[str] = None
    password: str
    bio: Optional[str] = None
    location: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None
    avatar: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    first_name: str
    last_name: str
    email: EmailStr
    phone: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None
    avatar: Optional[str] = None
    verified: UserVerified
    is_host: bool
    is_superhost: bool
    created_at: datetime
    stats: UserStats