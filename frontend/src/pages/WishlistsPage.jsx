import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import ListingCard from "../components/ListingCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { 
  Plus, 
  Heart, 
  Share, 
  MoreHorizontal, 
  Trash2, 
  Edit3 
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { listings } from "../data/mockData";

const WishlistsPage = () => {
  const [wishlists, setWishlists] = useState([
    {
      id: 1,
      name: "Beach Getaways",
      listings: [listings[0]],
      isPublic: true,
      collaborators: [],
      createdAt: "2024-01-15"
    },
    {
      id: 2, 
      name: "Mountain Retreats",
      listings: [listings[1]],
      isPublic: false,
      collaborators: ["jane@example.com"],
      createdAt: "2024-02-01"
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newWishlistName, setNewWishlistName] = useState("");

  const createWishlist = () => {
    if (newWishlistName.trim()) {
      const newWishlist = {
        id: wishlists.length + 1,
        name: newWishlistName.trim(),
        listings: [],
        isPublic: true,
        collaborators: [],
        createdAt: new Date().toISOString().split('T')[0]
      };
      setWishlists([...wishlists, newWishlist]);
      setNewWishlistName("");
      setShowCreateForm(false);
    }
  };

  const deleteWishlist = (id) => {
    setWishlists(wishlists.filter(w => w.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">Wishlists</h1>
            <p className="text-gray-600">Create lists of your favorite places</p>
          </div>
          
          <Button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center space-x-2 bg-gray-900 hover:bg-gray-800"
          >
            <Plus size={16} />
            <span>Create new list</span>
          </Button>
        </div>

        {/* Create Wishlist Form */}
        {showCreateForm && (
          <Card className="p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Create a new wishlist
            </h3>
            <div className="flex space-x-4">
              <Input
                placeholder="Wishlist name"
                value={newWishlistName}
                onChange={(e) => setNewWishlistName(e.target.value)}
                className="flex-1"
                onKeyPress={(e) => e.key === 'Enter' && createWishlist()}
              />
              <Button onClick={createWishlist}>
                Create
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowCreateForm(false);
                  setNewWishlistName("");
                }}
              >
                Cancel
              </Button>
            </div>
          </Card>
        )}

        {/* Wishlists Grid */}
        {wishlists.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">❤️</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Create your first wishlist
            </h2>
            <p className="text-gray-600 mb-6">
              As you search, tap the heart icon to save your favorite places to stay or things to do to a wishlist.
            </p>
            <Button
              onClick={() => setShowCreateForm(true)}
              className="bg-gray-900 hover:bg-gray-800"
            >
              Create a wishlist
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlists.map((wishlist) => (
              <Card key={wishlist.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <div className="relative">
                  {/* Wishlist Cover Image */}
                  <div className="aspect-square bg-gray-200 relative overflow-hidden">
                    {wishlist.listings.length > 0 ? (
                      <img
                        src={wishlist.listings[0].images[0]}
                        alt={wishlist.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                        <Heart size={40} className="text-gray-400" />
                      </div>
                    )}
                    
                    {/* Listing Count Overlay */}
                    {wishlist.listings.length > 1 && (
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                        {wishlist.listings.length} saved
                      </div>
                    )}
                  </div>

                  {/* Actions Menu */}
                  <div className="absolute top-4 left-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="ghost" className="w-8 h-8 p-0 bg-white/80 hover:bg-white">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuItem>
                          <Edit3 size={14} className="mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share size={14} className="mr-2" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => deleteWishlist(wishlist.id)}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 size={14} className="mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900 flex-1">
                      {wishlist.name}
                    </h3>
                    <Button size="sm" variant="ghost" className="p-1 ml-2">
                      <Share size={14} />
                    </Button>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">
                    {wishlist.listings.length === 0 
                      ? "No saved places yet"
                      : `${wishlist.listings.length} saved place${wishlist.listings.length > 1 ? 's' : ''}`
                    }
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {wishlist.isPublic ? (
                        <span className="text-xs text-green-600 font-medium">Public</span>
                      ) : (
                        <span className="text-xs text-gray-500 font-medium">Private</span>
                      )}
                      
                      {wishlist.collaborators.length > 0 && (
                        <span className="text-xs text-blue-600 font-medium">
                          Shared with {wishlist.collaborators.length}
                        </span>
                      )}
                    </div>
                    
                    <Link to={`/wishlists/${wishlist.id}`}>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Recent Activity */}
        {wishlists.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Recently saved
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {listings.slice(0, 4).map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 bg-white rounded-xl p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Make the most of your wishlists
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart size={20} className="text-red-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Save as you explore</h3>
              <p className="text-sm text-gray-600">
                Tap the heart icon on any listing to add it to a wishlist
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Share size={20} className="text-blue-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Share with friends</h3>
              <p className="text-sm text-gray-600">
                Make wishlists public or share them with travel companions
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Plus size={20} className="text-green-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Stay organized</h3>
              <p className="text-sm text-gray-600">
                Create different lists for different types of trips
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistsPage;