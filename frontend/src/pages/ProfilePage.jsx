import React, { useState } from "react";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { 
  Camera, 
  MapPin, 
  Calendar, 
  Star, 
  Shield, 
  Globe,
  Edit3,
  Settings,
  Bell,
  CreditCard,
  Lock,
  HelpCircle,
  LogOut
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    bio: "I love traveling and discovering new cultures. Always excited to meet fellow adventurers and share travel stories!",
    location: "San Francisco, CA",
    joinDate: "2022-03-15",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    verified: {
      email: true,
      phone: true,
      identity: true
    },
    stats: {
      trips: 12,
      reviews: 8,
      rating: 4.8,
      yearsHosting: 0
    }
  });

  const reviews = [
    {
      id: 1,
      reviewer: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
      },
      rating: 5,
      date: "March 2024",
      text: "John was an excellent guest! Very respectful of our space and left everything clean and tidy. Would definitely host again."
    },
    {
      id: 2,
      reviewer: {
        name: "Michael Chen", 
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
      },
      rating: 5,
      date: "February 2024", 
      text: "Great communication and a wonderful guest. Highly recommend!"
    }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Save profile logic here
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="profile" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-8">
            {/* Profile Header */}
            <Card className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
                <div className="relative">
                  <Avatar className="w-32 h-32">
                    <AvatarImage src={profile.avatar} />
                    <AvatarFallback className="text-2xl">{profile.firstName[0]}{profile.lastName[0]}</AvatarFallback>
                  </Avatar>
                  <Button
                    size="sm"
                    className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0 bg-white border-2 border-gray-100 text-gray-600 hover:text-gray-900"
                  >
                    <Camera size={16} />
                  </Button>
                </div>

                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          placeholder="First name"
                          value={profile.firstName}
                          onChange={(e) => setProfile(prev => ({ ...prev, firstName: e.target.value }))}
                        />
                        <Input
                          placeholder="Last name" 
                          value={profile.lastName}
                          onChange={(e) => setProfile(prev => ({ ...prev, lastName: e.target.value }))}
                        />
                      </div>
                      <Textarea
                        placeholder="Tell us about yourself"
                        value={profile.bio}
                        onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                        rows={3}
                      />
                      <Input
                        placeholder="Location"
                        value={profile.location}
                        onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                      />
                      <div className="flex space-x-3">
                        <Button onClick={handleSave}>Save</Button>
                        <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h1 className="text-3xl font-semibold text-gray-900">
                          {profile.firstName} {profile.lastName}
                        </h1>
                        <Button 
                          variant="outline" 
                          onClick={() => setIsEditing(true)}
                          className="flex items-center space-x-2"
                        >
                          <Edit3 size={16} />
                          <span>Edit</span>
                        </Button>
                      </div>
                      
                      <p className="text-gray-700 mb-4">{profile.bio}</p>
                      
                      <div className="flex items-center space-x-6 text-sm text-gray-600 mb-6">
                        <div className="flex items-center space-x-1">
                          <MapPin size={16} />
                          <span>{profile.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} />
                          <span>Joined {new Date(profile.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 mb-6">
                        {profile.verified.email && (
                          <Badge variant="outline" className="flex items-center space-x-1">
                            <Shield size={12} />
                            <span>Email verified</span>
                          </Badge>
                        )}
                        {profile.verified.phone && (
                          <Badge variant="outline" className="flex items-center space-x-1">
                            <Shield size={12} />
                            <span>Phone verified</span>
                          </Badge>
                        )}
                        {profile.verified.identity && (
                          <Badge variant="outline" className="flex items-center space-x-1">
                            <Shield size={12} />
                            <span>Identity verified</span>
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center">
                          <div className="text-2xl font-semibold text-gray-900">{profile.stats.trips}</div>
                          <div className="text-sm text-gray-600">Trips</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-semibold text-gray-900">{profile.stats.reviews}</div>
                          <div className="text-sm text-gray-600">Reviews</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-1">
                            <Star size={20} className="fill-current text-yellow-400" />
                            <span className="text-2xl font-semibold text-gray-900">{profile.stats.rating}</span>
                          </div>
                          <div className="text-sm text-gray-600">Rating</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-semibold text-gray-900">{profile.stats.yearsHosting || "New"}</div>
                          <div className="text-sm text-gray-600">Years hosting</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Reviews */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Reviews ({reviews.length})</h2>
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="flex space-x-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={review.reviewer.avatar} />
                      <AvatarFallback>{review.reviewer.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-medium text-gray-900">{review.reviewer.name}</h3>
                        <div className="flex items-center space-x-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={14} className="fill-current text-yellow-400" />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="account" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between py-4 border-b">
                  <div className="flex items-center space-x-3">
                    <Settings size={20} className="text-gray-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">Personal information</h3>
                      <p className="text-sm text-gray-600">Update your personal details</p>
                    </div>
                  </div>
                  <Button variant="outline">Edit</Button>
                </div>
                
                <div className="flex items-center justify-between py-4 border-b">
                  <div className="flex items-center space-x-3">
                    <Bell size={20} className="text-gray-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">Notifications</h3>
                      <p className="text-sm text-gray-600">Manage your notification preferences</p>
                    </div>
                  </div>
                  <Button variant="outline">Manage</Button>
                </div>

                <div className="flex items-center justify-between py-4 border-b">
                  <div className="flex items-center space-x-3">
                    <CreditCard size={20} className="text-gray-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">Payment methods</h3>
                      <p className="text-sm text-gray-600">Add or remove payment methods</p>
                    </div>
                  </div>
                  <Button variant="outline">Manage</Button>
                </div>

                <div className="flex items-center justify-between py-4 border-b">
                  <div className="flex items-center space-x-3">
                    <Lock size={20} className="text-gray-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">Login & security</h3>
                      <p className="text-sm text-gray-600">Update your password and secure your account</p>
                    </div>
                  </div>
                  <Button variant="outline">Update</Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Privacy Settings</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Profile visibility</h3>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-3">
                      <input type="radio" name="visibility" className="rounded" defaultChecked />
                      <span className="text-sm">Public - Anyone can see your profile</span>
                    </label>
                    <label className="flex items-center space-x-3">
                      <input type="radio" name="visibility" className="rounded" />
                      <span className="text-sm">Private - Only people you've interacted with can see your profile</span>
                    </label>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Preferences</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Language and region</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option>English</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option>USD - US Dollar</option>
                        <option>EUR - Euro</option>
                        <option>GBP - British Pound</option>
                        <option>CAD - Canadian Dollar</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm" className="flex items-center space-x-2">
              <Globe size={14} />
              <span>Switch to hosting</span>
            </Button>
            <Button variant="outline" size="sm" className="flex items-center space-x-2">
              <HelpCircle size={14} />
              <span>Help Center</span>
            </Button>
            <Button variant="outline" size="sm" className="flex items-center space-x-2 text-red-600 hover:text-red-700">
              <LogOut size={14} />
              <span>Log out</span>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;