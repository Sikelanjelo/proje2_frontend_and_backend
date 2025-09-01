from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime, date
from bson import ObjectId
from enum import Enum

class BookingStatus(str, Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"

class GuestInfo(BaseModel):
    adults: int = 1
    children: int = 0
    infants: int = 0

class Booking(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()))
    listing_id: str
    guest_id: str
    host_id: str
    check_in: date
    check_out: date
    guests: GuestInfo
    total_price: float
    service_fee: float = 0.0
    cleaning_fee: float = 0.0
    final_total: float
    status: BookingStatus = BookingStatus.PENDING
    special_requests: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    confirmed_at: Optional[datetime] = None
    cancelled_at: Optional[datetime] = None

    class Config:
        json_encoders = {
            ObjectId: str,
            datetime: lambda dt: dt.isoformat(),
            date: lambda d: d.isoformat()
        }

class BookingCreate(BaseModel):
    listing_id: str
    check_in: date
    check_out: date
    guests: GuestInfo
    special_requests: Optional[str] = None

class BookingUpdate(BaseModel):
    status: Optional[BookingStatus] = None
    special_requests: Optional[str] = None

class BookingResponse(BaseModel):
    id: str
    listing_id: str
    guest_id: str
    host_id: str
    check_in: date
    check_out: date
    guests: GuestInfo
    total_price: float
    service_fee: float
    cleaning_fee: float
    final_total: float
    status: BookingStatus
    special_requests: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    confirmed_at: Optional[datetime] = None
    cancelled_at: Optional[datetime] = None