// Mock data for the Airbnb clone

export const categories = [
  { id: "popular", name: "Popular", icon: "🏠" },
  { id: "arts", name: "Arts & culture", icon: "🎨" },
  { id: "beach", name: "Beach", icon: "🏖️" },
  { id: "mountains", name: "Mountains", icon: "⛰️" },
  { id: "outdoors", name: "Outdoors", icon: "🌲" },
  { id: "things", name: "Things to do", icon: "🎯" },
  { id: "travel", name: "Travel tips & inspiration", icon: "✈️" },
  { id: "apartments", name: "Airbnb-friendly apartments", icon: "🏢" }
];

export const destinations = [
  {
    id: 1,
    name: "Lake Michigan",
    type: "Monthly Rentals",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Barcelona", 
    type: "Monthly Rentals",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Portland",
    type: "Monthly Rentals", 
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Minneapolis",
    type: "Villa rentals",
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    name: "San Juan",
    type: "Monthly Rentals",
    image: "https://images.unsplash.com/photo-1580237541049-2d715a09b5b4?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    name: "Galveston",
    type: "Cottage rentals",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    name: "Brooklyn",
    type: "Apartment rentals",
    image: "https://images.unsplash.com/photo-1496588152823-86ff7695e68f?w=400&h=300&fit=crop"
  },
  {
    id: 8,
    name: "Montreal", 
    type: "Apartment rentals",
    image: "https://images.unsplash.com/photo-1517329782449-810562a4ec2f?w=400&h=300&fit=crop"
  },
  {
    id: 9,
    name: "Cleveland",
    type: "Apartment rentals", 
    image: "https://images.unsplash.com/photo-1464822759844-d150baec0494?w=400&h=300&fit=crop"
  },
  {
    id: 10,
    name: "Playa del Carmen",
    type: "Apartment rentals",
    image: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?w=400&h=300&fit=crop"
  },
  {
    id: 11,
    name: "North Myrtle Beach",
    type: "House rentals",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop"
  },
  {
    id: 12,
    name: "Portland",
    type: "Vacation rentals", 
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=300&fit=crop"
  }
];

export const listings = [
  {
    id: 1,
    title: "Luxurious Beachfront Villa",
    type: "Entire villa",
    location: "Malibu, California",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    price: 450,
    rating: 4.9,
    reviews: 127,
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da02f2f?w=800&h=600&fit=crop"
    ],
    host: {
      name: "Sarah",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      isSuperhost: true
    },
    amenities: ["WiFi", "Pool", "Kitchen", "Parking", "Ocean view", "Hot tub"],
    description: "Experience luxury at its finest in this stunning beachfront villa with panoramic ocean views."
  },
  {
    id: 2,
    title: "Cozy Mountain Cabin",
    type: "Entire cabin",
    location: "Aspen, Colorado", 
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    price: 285,
    rating: 4.8,
    reviews: 89,
    images: [
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
    ],
    host: {
      name: "Michael",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      isSuperhost: false
    },
    amenities: ["WiFi", "Fireplace", "Kitchen", "Ski-in/Ski-out", "Mountain view"],
    description: "Perfect mountain retreat with all the amenities you need for a memorable ski vacation."
  }
];

export const experiences = [
  {
    id: 1,
    title: "Wine Tasting in Tuscany",
    location: "Florence, Italy",
    duration: "3 hours",
    price: 89,
    rating: 4.95,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1506377247179-4b9e2df2a21b?w=400&h=300&fit=crop",
    host: {
      name: "Marco",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    category: "Food & drink"
  },
  {
    id: 2,
    title: "Street Art Tour", 
    location: "Berlin, Germany",
    duration: "2.5 hours",
    price: 45,
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
    host: {
      name: "Klaus",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    },
    category: "Arts & culture"
  }
];

export const services = [
  {
    id: 1,
    title: "Private Chef Service",
    location: "Available nationwide",
    price: 150,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    provider: {
      name: "Chef Isabella",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
      verified: true
    },
    category: "Food & dining"
  },
  {
    id: 2,
    title: "Photography Session",
    location: "Available in major cities", 
    price: 200,
    rating: 4.85,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop",
    provider: {
      name: "Alex Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      verified: true
    },
    category: "Photography"
  }
];