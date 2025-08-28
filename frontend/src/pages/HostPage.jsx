import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { 
  Home, 
  DollarSign, 
  Shield, 
  Star, 
  Users, 
  Globe,
  Calendar,
  MessageSquare,
  TrendingUp,
  Camera,
  Wifi,
  Car
} from "lucide-react";

const HostPage = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = {
    totalEarnings: 12450,
    thisMonth: 2850,
    occupancyRate: 78,
    avgRating: 4.9,
    totalGuests: 156,
    responseRate: 100
  };

  const upcomingBookings = [
    {
      id: 1,
      guest: "Sarah Johnson",
      dates: "Mar 15-20, 2024",
      guests: 4,
      earning: 1250,
      status: "confirmed"
    },
    {
      id: 2,
      guest: "Michael Chen", 
      dates: "Mar 22-25, 2024",
      guests: 2,
      earning: 675,
      status: "pending"
    }
  ];

  const listings = [
    {
      id: 1,
      title: "Luxurious Beachfront Villa",
      location: "Malibu, California",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&h=200&fit=crop",
      price: 450,
      rating: 4.9,
      reviews: 127,
      bookings: 15,
      status: "active"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            Welcome back, John!
          </h1>
          <p className="text-gray-600">Here's what's happening with your listings</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <Card className="p-6 text-center">
            <DollarSign size={24} className="mx-auto text-green-600 mb-2" />
            <div className="text-2xl font-semibold text-gray-900">${stats.totalEarnings}</div>
            <div className="text-sm text-gray-600">Total earnings</div>
          </Card>
          
          <Card className="p-6 text-center">
            <TrendingUp size={24} className="mx-auto text-blue-600 mb-2" />
            <div className="text-2xl font-semibold text-gray-900">${stats.thisMonth}</div>
            <div className="text-sm text-gray-600">This month</div>
          </Card>

          <Card className="p-6 text-center">
            <Calendar size={24} className="mx-auto text-purple-600 mb-2" />
            <div className="text-2xl font-semibold text-gray-900">{stats.occupancyRate}%</div>
            <div className="text-sm text-gray-600">Occupancy rate</div>
          </Card>

          <Card className="p-6 text-center">
            <Star size={24} className="mx-auto text-yellow-500 mb-2" />
            <div className="text-2xl font-semibold text-gray-900">{stats.avgRating}</div>
            <div className="text-sm text-gray-600">Avg rating</div>
          </Card>

          <Card className="p-6 text-center">
            <Users size={24} className="mx-auto text-indigo-600 mb-2" />
            <div className="text-2xl font-semibold text-gray-900">{stats.totalGuests}</div>
            <div className="text-sm text-gray-600">Total guests</div>
          </Card>

          <Card className="p-6 text-center">
            <MessageSquare size={24} className="mx-auto text-red-500 mb-2" />
            <div className="text-2xl font-semibold text-gray-900">{stats.responseRate}%</div>
            <div className="text-sm text-gray-600">Response rate</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Your Listings */}
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Your listings</h2>
                <Button className="bg-[#FF5A5F] hover:bg-[#E00007]">
                  Create new listing
                </Button>
              </div>

              <div className="space-y-4">
                {listings.map((listing) => (
                  <div key={listing.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{listing.title}</h3>
                      <p className="text-sm text-gray-600 mb-1">{listing.location}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <Star size={12} className="fill-current text-yellow-400" />
                          <span>{listing.rating} ({listing.reviews})</span>
                        </div>
                        <span className="text-gray-600">{listing.bookings} bookings</span>
                        <span className="text-green-600 font-medium">${listing.price}/night</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">View</Button>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Performance Insights */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance insights</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <TrendingUp size={20} className="text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Great booking performance!</h3>
                      <p className="text-sm text-gray-600">Your occupancy rate is 15% above average</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Star size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Excellent reviews!</h3>
                      <p className="text-sm text-gray-600">You're maintaining a 4.9-star rating</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Bookings */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming bookings</h3>
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <div key={booking.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900">{booking.guest}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{booking.dates}</p>
                    <p className="text-sm text-gray-600 mb-2">{booking.guests} guests</p>
                    <p className="text-sm font-medium text-green-600">${booking.earning}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View all bookings
              </Button>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar size={16} className="mr-2" />
                  Update calendar
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign size={16} className="mr-2" />
                  Adjust pricing
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare size={16} className="mr-2" />
                  Message guests
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Camera size={16} className="mr-2" />
                  Update photos
                </Button>
              </div>
            </Card>

            {/* Host Resources */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Host resources</h3>
              <div className="space-y-3">
                <Link to="#" className="block p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Shield size={16} className="text-blue-600" />
                    <div>
                      <div className="font-medium text-gray-900">AirCover protection</div>
                      <div className="text-xs text-gray-600">Learn about host protection</div>
                    </div>
                  </div>
                </Link>
                
                <Link to="#" className="block p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Globe size={16} className="text-green-600" />
                    <div>
                      <div className="font-medium text-gray-900">Community forum</div>
                      <div className="text-xs text-gray-600">Connect with other hosts</div>
                    </div>
                  </div>
                </Link>

                <Link to="#" className="block p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Star size={16} className="text-yellow-500" />
                    <div>
                      <div className="font-medium text-gray-900">Hosting tips</div>
                      <div className="text-xs text-gray-600">Improve your hosting skills</div>
                    </div>
                  </div>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostPage;