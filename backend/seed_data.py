"""
Seed script to populate the database with initial data from the frontend mock data.
Run this script once to populate the database with sample data.
"""

import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
from datetime import datetime, date
from utils.auth import get_password_hash

# Database configuration
MONGO_URL = os.environ.get('MONGO_URL')
DB_NAME = os.environ.get('DB_NAME', 'airbnb_clone')

# Sample data based on frontend mock data
SAMPLE_USERS = [
    {
        "_id": ObjectId(),
        "first_name": "Sarah",
        "last_name": "Johnson", 
        "email": "sarah@example.com",
        "password_hash": None,  # Will be set below
        "bio": "Travel enthusiast and professional host",
        "location": "Malibu, California",
        "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        "verified": {"email": True, "phone": True, "identity": True},
        "is_host": True,
        "is_superhost": True,
        "created_at": datetime.utcnow(),
        "stats": {"trips": 0, "reviews": 25, "rating": 4.9, "years_hosting": 3}
    },
    {
        "_id": ObjectId(),
        "first_name": "Michael",
        "last_name": "Chen",
        "email": "michael@example.com", 
        "password_hash": None,  # Will be set below
        "bio": "Mountain lover and ski instructor",
        "location": "Aspen, Colorado",
        "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
        "verified": {"email": True, "phone": False, "identity": True},
        "is_host": True,
        "is_superhost": False,
        "created_at": datetime.utcnow(),
        "stats": {"trips": 0, "reviews": 18, "rating": 4.8, "years_hosting": 2}
    },
    {
        "_id": ObjectId(),
        "first_name": "John",
        "last_name": "Doe",
        "email": "john@example.com",
        "password_hash": None,  # Will be set below
        "bio": "I love traveling and discovering new cultures. Always excited to meet fellow adventurers and share travel stories!",
        "location": "San Francisco, CA",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        "verified": {"email": True, "phone": True, "identity": True},
        "is_host": False,
        "is_superhost": False,
        "created_at": datetime.utcnow(),
        "stats": {"trips": 12, "reviews": 8, "rating": 4.8, "years_hosting": 0}
    }
]

def create_sample_listings():
    """Create sample listings based on mock data."""
    # Find host user IDs
    sarah_id = None
    michael_id = None
    
    for user in SAMPLE_USERS:
        if user["first_name"] == "Sarah":
            sarah_id = str(user["_id"])
        elif user["first_name"] == "Michael":
            michael_id = str(user["_id"])
    
    return [
        {
            "_id": ObjectId(),
            "title": "Luxurious Beachfront Villa",
            "description": "Experience luxury at its finest in this stunning beachfront villa with panoramic ocean views.",
            "type": "Entire villa",
            "location": "Malibu, California",
            "images": [
                "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1502005229762-cf1b2da02f2f?w=800&h=600&fit=crop"
            ],
            "price": 450.0,
            "guests": 8,
            "bedrooms": 4,
            "bathrooms": 3,
            "amenities": ["WiFi", "Pool", "Kitchen", "Parking", "Ocean view", "Hot tub"],
            "host_id": sarah_id,
            "rating": 4.9,
            "review_count": 127,
            "coordinates": {"latitude": 34.0259, "longitude": -118.7798},
            "rules": ["No smoking", "No parties", "Check-in after 3 PM"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Cozy Mountain Cabin",
            "description": "Perfect mountain retreat with all the amenities you need for a memorable ski vacation.",
            "type": "Entire cabin",
            "location": "Aspen, Colorado",
            "images": [
                "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
            ],
            "price": 285.0,
            "guests": 6,
            "bedrooms": 3,
            "bathrooms": 2,
            "amenities": ["WiFi", "Fireplace", "Kitchen", "Ski-in/Ski-out", "Mountain view"],
            "host_id": michael_id,
            "rating": 4.8,
            "review_count": 89,
            "coordinates": {"latitude": 39.1911, "longitude": -106.8175},
            "rules": ["No smoking", "Pets allowed", "Quiet hours after 10 PM"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        # Turkish Properties
        {
            "_id": ObjectId(),
            "title": "Historic Ottoman Mansion in Sultanahmet",
            "description": "Muhteşem Boğaz manzaralı tarihi Osmanlı konağı. İstanbul'un kalbinde, Ayasofya ve Sultanahmet Camii'ne yürüme mesafesinde eşsiz bir konaklama deneyimi.",
            "type": "Entire house",
            "location": "Sultanahmet, Istanbul, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=800&h=600&fit=crop"
            ],
            "price": 180.0,
            "guests": 10,
            "bedrooms": 5,
            "bathrooms": 3,
            "amenities": ["WiFi", "Kitchen", "Fireplace", "Bosphorus view", "Historical architecture", "Turkish breakfast"],
            "host_id": sarah_id,
            "rating": 4.95,
            "review_count": 156,
            "coordinates": {"latitude": 41.0058, "longitude": 28.9784},
            "rules": ["Respecting historical value", "No loud music", "Check-in after 2 PM"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Cappadocia Cave Villa with Balloon Views",
            "description": "Kapadokya'nın büyülü mağara evinde kalın. Her sabah pencerenizden yüzlerce sıcak hava balonunu izleyin. Geleneksel Kapadokya mimarisi ve modern konfor bir arada.",
            "type": "Entire cave house",
            "location": "Göreme, Cappadocia, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73bb4?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578271889906-127946d954ca?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop"
            ],
            "price": 220.0,
            "guests": 6,
            "bedrooms": 3,
            "bathrooms": 2,
            "amenities": ["WiFi", "Kitchen", "Balloon view", "Cave architecture", "Hiking trails", "Traditional decor"],
            "host_id": michael_id,
            "rating": 4.92,
            "review_count": 203,
            "coordinates": {"latitude": 38.6431, "longitude": 34.8302},
            "rules": ["No smoking indoors", "Respect the cave structure", "Early morning balloon viewing recommended"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Turquoise Coast Villa in Kaş",
            "description": "Akdeniz'in turkuaz sularına nazır lüks villa. Kaş'ın büyülü atmosferinde, özel plaj erişimi ve muhteşem deniz manzarası ile unutulmaz tatil deneyimi.",
            "type": "Entire villa",
            "location": "Kaş, Antalya, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578271889906-127946d954ca?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop"
            ],
            "price": 350.0,
            "guests": 8,
            "bedrooms": 4,
            "bathrooms": 4,
            "amenities": ["WiFi", "Pool", "Kitchen", "Private beach", "Sea view", "Boat trips", "Snorkeling"],
            "host_id": sarah_id,
            "rating": 4.88,
            "review_count": 92,
            "coordinates": {"latitude": 36.2042, "longitude": 29.6368},
            "rules": ["No loud music after 10 PM", "Beach access responsibility", "Pool maintenance included"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Pamukkale Thermal Resort House",
            "description": "Pamukkale'nin doğal termal havuzlarına 5 dakika mesafede huzurlu ev. Şifa verici termal sular ve beyaz travertenler eşliğinde dinlendirici tatil.",
            "type": "Entire house",
            "location": "Pamukkale, Denizli, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1578271889906-127946d954ca?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1605522324851-d68c094ce288?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&h=600&fit=crop"
            ],
            "price": 95.0,
            "guests": 6,
            "bedrooms": 3,
            "bathrooms": 2,
            "amenities": ["WiFi", "Kitchen", "Thermal pools nearby", "Garden", "Hiking", "Historical sites"],
            "host_id": michael_id,
            "rating": 4.7,
            "review_count": 78,
            "coordinates": {"latitude": 37.9344, "longitude": 29.1270},
            "rules": ["Thermal pool etiquette", "No shoes inside", "Quiet neighborhood respect"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        # More Turkish Properties
        {
            "_id": ObjectId(),
            "title": "Cunda Island Seaside Villa with Private Beach",
            "description": "Cunda Adası'nın en güzel koyunda özel plajlı villa. Ege Denizi'nin turkuaz sularına nazır, geleneksel taş ev mimarisi. Ayvalık merkezine 10 dakika.",
            "type": "Entire villa",
            "location": "Cunda Merkez, Ayvalık, Balıkesir, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578271889906-127946d954ca?w=800&h=600&fit=crop"
            ],
            "price": 195.0,
            "guests": 8,
            "bedrooms": 4,
            "bathrooms": 3,
            "amenities": ["WiFi", "Private beach", "Kitchen", "Sea view", "Traditional architecture", "Fishing boats"],
            "host_id": sarah_id,
            "rating": 4.89,
            "review_count": 164,
            "coordinates": {"latitude": 39.5167, "longitude": 26.9417},
            "rules": ["Respect island tranquility", "No loud music after 10 PM", "Fishing equipment available"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Boutique Stone House in Alaçatı",
            "description": "Alaçatı'nın rüzgar sörfü cennetinde butik taş ev. Otantik Ege mimarisi, renkli sokaklar ve ünlü Alaçatı rüzgarı ile unutulmaz tatil.",
            "type": "Entire house",
            "location": "Alaçatı, Çeşme, İzmir, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1578271889906-127946d954ca?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1605522324851-d68c094ce288?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&h=600&fit=crop"
            ],
            "price": 165.0,
            "guests": 6,
            "bedrooms": 3,
            "bathrooms": 2,
            "amenities": ["WiFi", "Kitchen", "Garden", "Windsurf nearby", "Traditional stone architecture", "Cycling"],
            "host_id": michael_id,
            "rating": 4.91,
            "review_count": 98,
            "coordinates": {"latitude": 38.3000, "longitude": 26.3667},
            "rules": ["Stone house preservation", "Windsurf equipment rental nearby", "Local market visits recommended"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Luxury Yacht in Bodrum Marina",
            "description": "Bodrum Marina'da lüks yat deneyimi. Turkuaz koylar, antik şehir manzarası ve Ege'nin en güzel günbatımları ile özel yat turu.",
            "type": "Entire yacht",
            "location": "Bodrum Marina, Muğla, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578271889906-127946d954ca?w=800&h=600&fit=crop"
            ],
            "price": 420.0,
            "guests": 10,
            "bedrooms": 5,
            "bathrooms": 4,
            "amenities": ["WiFi", "Full yacht crew", "Kitchen", "Water sports", "Sunset cruise", "Fishing equipment"],
            "host_id": sarah_id,
            "rating": 4.96,
            "review_count": 187,
            "coordinates": {"latitude": 37.0344, "longitude": 27.4305},
            "rules": ["Professional crew included", "No diving without supervision", "Marina regulations apply"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Traditional Safranbolu House",
            "description": "UNESCO Dünya Mirası Safranbolu'da geleneksel Osmanlı evi. Tarihi dokular, ahşap mimarisi ve safran bahçeleri eşliğinde zamanda yolculuk.",
            "type": "Entire historic house",
            "location": "Safranbolu, Karabük, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=800&h=600&fit=crop"
            ],
            "price": 95.0,
            "guests": 6,
            "bedrooms": 3,
            "bathrooms": 2,
            "amenities": ["WiFi", "Kitchen", "Historical architecture", "Saffron garden", "Traditional decor", "UNESCO site"],
            "host_id": michael_id,
            "rating": 4.78,
            "review_count": 124,
            "coordinates": {"latitude": 41.2500, "longitude": 32.6833},
            "rules": ["UNESCO heritage respect", "Traditional house care", "Saffron season tours available"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Modern Loft in Galata Tower District",
            "description": "Galata Kulesi bölgesinde modern loft daire. İstanbul'un kalbinde, Boğaz manzarası, çatı terası ve şehrin en canlı bölgesinde konaklama.",
            "type": "Entire loft",
            "location": "Galata, Beyoğlu, Istanbul, Turkey", 
            "images": [
                "https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&h=600&fit=crop"
            ],
            "price": 145.0,
            "guests": 4,
            "bedrooms": 2,
            "bathrooms": 1,
            "amenities": ["WiFi", "Kitchen", "Rooftop terrace", "Galata Tower view", "Modern design", "City center"],
            "host_id": sarah_id,
            "rating": 4.87,
            "review_count": 267,
            "coordinates": {"latitude": 41.0256, "longitude": 28.9744},
            "rules": ["Rooftop access until midnight", "No smoking indoors", "Respect historic neighborhood"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "_id": ObjectId(),
            "title": "Butterfly Valley Eco Lodge",
            "description": "Fethiye Kelebekler Vadisi'nde ekolojik konaklama. Doğayla iç içe, kelebek türleri, mavi lagün ve paraşüt atlama noktası.",
            "type": "Eco lodge",
            "location": "Butterfly Valley, Fethiye, Muğla, Turkey",
            "images": [
                "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1578271889906-127946d954ca?w=800&h=600&fit=crop"
            ],
            "price": 75.0,
            "guests": 4,
            "bedrooms": 2,
            "bathrooms": 1,
            "amenities": ["No WiFi (digital detox)", "Eco-friendly", "Hiking trails", "Blue lagoon", "Butterfly watching", "Paragliding"],
            "host_id": michael_id,
            "rating": 4.82,
            "review_count": 89,
            "coordinates": {"latitude": 36.5500, "longitude": 29.1167},
            "rules": ["Eco-friendly practices", "No plastic bottles", "Nature conservation"],
            "availability": [],
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]

SAMPLE_CATEGORIES = [
    {"id": "popular", "name": "Popular", "icon": "🏠"},
    {"id": "arts", "name": "Arts & culture", "icon": "🎨"},
    {"id": "beach", "name": "Beach", "icon": "🏖️"},
    {"id": "mountains", "name": "Mountains", "icon": "⛰️"},
    {"id": "outdoors", "name": "Outdoors", "icon": "🌲"},
    {"id": "things", "name": "Things to do", "icon": "🎯"},
    {"id": "travel", "name": "Travel tips & inspiration", "icon": "✈️"},
    {"id": "apartments", "name": "Airbnb-friendly apartments", "icon": "🏢"}
]

SAMPLE_DESTINATIONS = [
    {"id": 1, "name": "Lake Michigan", "type": "Monthly Rentals", "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop"},
    {"id": 2, "name": "Barcelona", "type": "Monthly Rentals", "image": "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&h=300&fit=crop"},
    {"id": 3, "name": "Portland", "type": "Monthly Rentals", "image": "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=300&fit=crop"},
    {"id": 4, "name": "Minneapolis", "type": "Villa rentals", "image": "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=400&h=300&fit=crop"},
    {"id": 5, "name": "San Juan", "type": "Monthly Rentals", "image": "https://images.unsplash.com/photo-1580237541049-2d715a09b5b4?w=400&h=300&fit=crop"},
    {"id": 6, "name": "Galveston", "type": "Cottage rentals", "image": "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop"}
]

async def seed_database():
    """Seed the database with sample data."""
    client = AsyncIOMotorClient(MONGO_URL)
    db = client[DB_NAME]
    
    try:
        print("🌱 Starting database seeding...")
        
        # Hash passwords for users
        default_password = get_password_hash("password123")
        for user in SAMPLE_USERS:
            user["password_hash"] = default_password
        
        # Clear existing data
        await db.users.delete_many({})
        await db.listings.delete_many({})
        await db.categories.delete_many({})
        await db.destinations.delete_many({})
        
        print("🗑️  Cleared existing data")
        
        # Insert users
        await db.users.insert_many(SAMPLE_USERS)
        print(f"👥 Inserted {len(SAMPLE_USERS)} users")
        
        # Insert listings
        sample_listings = create_sample_listings()
        await db.listings.insert_many(sample_listings)
        print(f"🏠 Inserted {len(sample_listings)} listings")
        
        # Insert categories
        await db.categories.insert_many(SAMPLE_CATEGORIES)
        print(f"📂 Inserted {len(SAMPLE_CATEGORIES)} categories")
        
        # Insert destinations
        await db.destinations.insert_many(SAMPLE_DESTINATIONS)
        print(f"🌍 Inserted {len(SAMPLE_DESTINATIONS)} destinations")
        
        print("✅ Database seeding completed successfully!")
        print("\nDefault login credentials:")
        print("Email: sarah@example.com, michael@example.com, or john@example.com")
        print("Password: password123")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        raise
    
    finally:
        client.close()

if __name__ == "__main__":
    # Load environment variables
    from dotenv import load_dotenv
    load_dotenv()
    
    asyncio.run(seed_database())