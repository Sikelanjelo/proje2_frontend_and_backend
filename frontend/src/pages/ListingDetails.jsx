import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { 
  ArrowLeft, 
  Heart, 
  Share, 
  Star, 
  Users, 
  Bed, 
  Bath,
  Wifi,
  Car,
  Waves,
  ChefHat,
  Shield
} from "lucide-react";
import { listingsService } from "../services/listings";

const ListingDetails = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    const fetchListing = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const result = await listingsService.getListing(id);
        
        if (result.success) {
          setListing(result.listing);
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError('Failed to fetch listing details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchListing();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading listing details...</p>
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-4">
            {error || "Listing not found"}
          </h1>
          <Link to="/search">
            <Button>Back to search</Button>
          </Link>
        </div>
      </div>
    );
  }

  const amenityIcons = {
    "WiFi": <Wifi size={20} />,
    "Pool": <Waves size={20} />,
    "Kitchen": <ChefHat size={20} />,
    "Parking": <Car size={20} />,
    "Hot tub": <Waves size={20} />
  };

  const totalPrice = listing.price * 5; // Assuming 5 nights
  const serviceFee = Math.round(totalPrice * 0.14);
  const cleaningFee = 75;
  const finalTotal = totalPrice + serviceFee + cleaningFee;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/search" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft size={20} />
            <span>Back to results</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <Heart size={16} className={isWishlisted ? "fill-red-500 text-red-500" : ""} />
              <span>Save</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <Share size={16} />
              <span>Share</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            {listing.title}
          </h1>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Star size={14} className="fill-current text-gray-900" />
              <span className="font-medium">{listing.rating}</span>
              <span className="text-gray-600">({listing.reviews} reviews)</span>
            </div>
            <span className="text-gray-600">•</span>
            <span className="text-gray-900 font-medium">{listing.location}</span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl overflow-hidden mb-12">
          <div className="aspect-square">
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden md:grid grid-rows-2 gap-4">
            <img
              src={listing.images[1] || listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover rounded-tr-xl"
            />
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover rounded-br-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Listing Info */}
            <div className="pb-8 border-b border-gray-200">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {listing.type} hosted by {listing.host.name}
                  </h2>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Users size={16} />
                    <span>{listing.guests} guests</span>
                    <span>•</span>
                    <Bed size={16} />
                    <span>{listing.bedrooms} bedrooms</span>
                    <span>•</span>
                    <Bath size={16} />
                    <span>{listing.bathrooms} bathrooms</span>
                  </div>
                </div>
                <Avatar className="w-12 h-12">
                  <AvatarImage src={listing.host.avatar} />
                  <AvatarFallback>{listing.host.name[0]}</AvatarFallback>
                </Avatar>
              </div>
              
              {listing.host.isSuperhost && (
                <div className="flex items-center space-x-2 text-sm">
                  <Shield size={16} className="text-red-500" />
                  <span className="font-medium">{listing.host.name} is a Superhost</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="pb-8 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                About this place
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {listing.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="pb-8 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                What this place offers
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {listing.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-3">
                    {amenityIcons[amenity] || <Wifi size={20} />}
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="pb-8 border-b border-gray-200">
              <div className="flex items-center space-x-2 mb-6">
                <Star size={20} className="fill-current text-gray-900" />
                <span className="text-lg font-semibold">
                  {listing.rating} · {listing.reviews} reviews
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">Jane Doe</div>
                      <div className="text-sm text-gray-600">March 2024</div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">
                    Amazing place with stunning views! The host was very responsive and the location was perfect for our needs.
                  </p>
                </Card>
                
                <Card className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" />
                      <AvatarFallback>MS</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">Mike Smith</div>
                      <div className="text-sm text-gray-600">February 2024</div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">
                    Excellent stay! Clean, comfortable, and exactly as described. Would definitely book again.
                  </p>
                </Card>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8 p-6 shadow-xl border-gray-200">
              <div className="flex items-baseline space-x-2 mb-6">
                <span className="text-2xl font-semibold text-gray-900">
                  ${listing.price}
                </span>
                <span className="text-gray-600">night</span>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-2">
                  <div className="border border-gray-300 rounded-lg p-3">
                    <label className="text-xs font-semibold text-gray-900 block mb-1">
                      CHECK-IN
                    </label>
                    <input 
                      type="date" 
                      className="w-full text-sm border-0 p-0 focus:ring-0"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                    />
                  </div>
                  <div className="border border-gray-300 rounded-lg p-3">
                    <label className="text-xs font-semibold text-gray-900 block mb-1">
                      CHECK-OUT
                    </label>
                    <input 
                      type="date" 
                      className="w-full text-sm border-0 p-0 focus:ring-0"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="border border-gray-300 rounded-lg p-3">
                  <label className="text-xs font-semibold text-gray-900 block mb-1">
                    GUESTS
                  </label>
                  <select 
                    className="w-full text-sm border-0 p-0 focus:ring-0"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  >
                    {[1,2,3,4,5,6,7,8].map(num => (
                      <option key={num} value={num}>{num} guest{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <Button className="w-full bg-[#FF5A5F] hover:bg-[#E00007] text-white font-medium py-3 rounded-lg mb-6">
                Reserve
              </Button>

              <div className="text-center text-sm text-gray-600 mb-6">
                You won't be charged yet
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">${listing.price} × 5 nights</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Cleaning fee</span>
                  <span>${cleaningFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Service fee</span>
                  <span>${serviceFee}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${finalTotal}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetails;