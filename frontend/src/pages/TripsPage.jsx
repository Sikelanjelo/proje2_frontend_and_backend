import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { CalendarDays, MapPin, MessageCircle, Star, Clock } from "lucide-react";

const TripsPage = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  const trips = {
    upcoming: [
      {
        id: 1,
        title: "Luxurious Beachfront Villa",
        location: "Malibu, California",
        dates: "Mar 15-20, 2024",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop",
        status: "Confirmed",
        host: "Sarah",
        checkIn: "3:00 PM",
        checkOut: "11:00 AM",
        guests: 4,
        price: 2250
      }
    ],
    past: [
      {
        id: 2,
        title: "Cozy Mountain Cabin",
        location: "Aspen, Colorado", 
        dates: "Jan 10-15, 2024",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400&h=300&fit=crop",
        status: "Completed",
        host: "Michael",
        rating: 5,
        price: 1425
      }
    ],
    cancelled: []
  };

  const experiences = [
    {
      id: 1,
      title: "Wine Tasting in Tuscany",
      location: "Florence, Italy",
      date: "Mar 16, 2024",
      time: "2:00 PM",
      image: "https://images.unsplash.com/photo-1506377247179-4b9e2df2a21b?w=300&h=200&fit=crop",
      status: "Confirmed"
    }
  ];

  const services = [
    {
      id: 1,
      title: "Private Chef Service",
      date: "Mar 17, 2024", 
      time: "7:00 PM",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop",
      status: "Confirmed"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Trips</h1>
          <p className="text-gray-600">Your travel plans and experiences</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 mb-8 border-b border-gray-200">
          {["upcoming", "past", "cancelled"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab
                  ? "border-gray-900 text-gray-900"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} ({trips[tab].length})
            </button>
          ))}
        </div>

        {/* Content */}
        {trips[activeTab].length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">✈️</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No {activeTab} trips
            </h2>
            <p className="text-gray-600 mb-6">
              {activeTab === "upcoming" 
                ? "Time to dust off your bags and start planning your next adventure"
                : `You don't have any ${activeTab} trips yet`
              }
            </p>
            {activeTab === "upcoming" && (
              <Link to="/">
                <Button className="bg-gray-900 hover:bg-gray-800">
                  Start searching
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Trips */}
            {trips[activeTab].map((trip) => (
              <Card key={trip.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
                  <div className="lg:col-span-1">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  
                  <div className="lg:col-span-2 space-y-4">
                    <div>
                      <Badge 
                        variant={trip.status === "Confirmed" ? "default" : "secondary"}
                        className="mb-2"
                      >
                        {trip.status}
                      </Badge>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {trip.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-gray-600 text-sm">
                        <div className="flex items-center space-x-1">
                          <MapPin size={14} />
                          <span>{trip.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <CalendarDays size={14} />
                          <span>{trip.dates}</span>
                        </div>
                      </div>
                    </div>

                    {activeTab === "upcoming" && (
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-900">Check-in</span>
                          <p className="text-gray-600">{trip.checkIn}</p>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Check-out</span>
                          <p className="text-gray-600">{trip.checkOut}</p>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Guests</span>
                          <p className="text-gray-600">{trip.guests}</p>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Host</span>
                          <p className="text-gray-600">{trip.host}</p>
                        </div>
                      </div>
                    )}

                    {activeTab === "past" && trip.rating && (
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          {[...Array(trip.rating)].map((_, i) => (
                            <Star key={i} size={16} className="fill-current text-yellow-400" />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">Your rating</span>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-1 flex flex-col justify-between">
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">
                        ${trip.price}
                      </div>
                      <div className="text-sm text-gray-600">total</div>
                    </div>
                    
                    <div className="space-y-2 mt-4">
                      {activeTab === "upcoming" && (
                        <Button className="w-full" size="sm">
                          <MessageCircle size={14} className="mr-2" />
                          Message host
                        </Button>
                      )}
                      <Button variant="outline" className="w-full" size="sm">
                        View details
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {/* Experiences and Services for Upcoming Trips */}
            {activeTab === "upcoming" && (experiences.length > 0 || services.length > 0) && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Your experiences & services
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {experiences.map((exp) => (
                    <Card key={exp.id} className="p-4 hover:shadow-md transition-shadow">
                      <div className="flex space-x-4">
                        <img
                          src={exp.image}
                          alt={exp.title}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <Badge variant="outline" className="mb-2 text-xs">
                            Experience
                          </Badge>
                          <h3 className="font-medium text-gray-900 mb-1">
                            {exp.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-2">
                            {exp.location}
                          </p>
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <Clock size={12} />
                            <span>{exp.date} at {exp.time}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}

                  {services.map((service) => (
                    <Card key={service.id} className="p-4 hover:shadow-md transition-shadow">
                      <div className="flex space-x-4">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <Badge variant="outline" className="mb-2 text-xs">
                            Service
                          </Badge>
                          <h3 className="font-medium text-gray-900 mb-1">
                            {service.title}
                          </h3>
                          <div className="flex items-center space-x-2 text-xs text-gray-500">
                            <Clock size={12} />
                            <span>{service.date} at {service.time}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TripsPage;