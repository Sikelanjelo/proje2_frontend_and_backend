import os
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import DuplicateKeyError
from bson import ObjectId
from datetime import datetime

# Database configuration
MONGO_URL = os.environ.get('MONGO_URL')
DB_NAME = os.environ.get('DB_NAME', 'airbnb_clone')

# Global database connection
client = None
database = None

async def connect_to_mongo():
    """Create database connection."""
    global client, database
    client = AsyncIOMotorClient(MONGO_URL)
    database = client[DB_NAME]
    
    # Create indexes
    await create_indexes()
    print(f"Connected to MongoDB: {DB_NAME}")

async def close_mongo_connection():
    """Close database connection."""
    global client
    if client:
        client.close()
        print("Disconnected from MongoDB")

def get_database():
    """Get database instance."""
    return database

async def create_indexes():
    """Create database indexes for better performance."""
    # User indexes
    await database.users.create_index("email", unique=True)
    await database.users.create_index("phone")
    
    # Listing indexes
    await database.listings.create_index("host_id")
    await database.listings.create_index("location")
    await database.listings.create_index("price")
    await database.listings.create_index([("location", "text"), ("title", "text")])
    await database.listings.create_index("is_active")
    
    # Booking indexes
    await database.bookings.create_index("guest_id")
    await database.bookings.create_index("host_id")
    await database.bookings.create_index("listing_id")
    await database.bookings.create_index("status")
    await database.bookings.create_index([("check_in", 1), ("check_out", 1)])
    
    # Review indexes
    await database.reviews.create_index("listing_id")
    await database.reviews.create_index("reviewer_id")
    await database.reviews.create_index("booking_id", unique=True)
    
    # Wishlist indexes
    await database.wishlists.create_index("user_id")
    await database.wishlists.create_index("listing_ids")

# Helper functions for common database operations
async def insert_document(collection: str, document: dict) -> str:
    """Insert a document and return its ID."""
    if "_id" not in document:
        document["_id"] = ObjectId()
    
    result = await database[collection].insert_one(document)
    return str(result.inserted_id)

async def find_document_by_id(collection: str, doc_id: str) -> dict:
    """Find a document by ID."""
    try:
        object_id = ObjectId(doc_id)
    except:
        return None
        
    return await database[collection].find_one({"_id": object_id})

async def update_document_by_id(collection: str, doc_id: str, update_data: dict) -> bool:
    """Update a document by ID."""
    try:
        object_id = ObjectId(doc_id)
    except:
        return False
    
    update_data["updated_at"] = datetime.utcnow()
    result = await database[collection].update_one(
        {"_id": object_id}, 
        {"$set": update_data}
    )
    return result.modified_count > 0

async def delete_document_by_id(collection: str, doc_id: str) -> bool:
    """Delete a document by ID."""
    try:
        object_id = ObjectId(doc_id)
    except:
        return False
        
    result = await database[collection].delete_one({"_id": object_id})
    return result.deleted_count > 0

def convert_mongo_document(doc: dict) -> dict:
    """Convert MongoDB document to API response format."""
    if doc and "_id" in doc:
        doc["id"] = str(doc["_id"])
        del doc["_id"]
    return doc