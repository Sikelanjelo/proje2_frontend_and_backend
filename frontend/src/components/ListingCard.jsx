import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { Button } from "./ui/button";

const ListingCard = ({ listing }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === listing.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? listing.images.length - 1 : prev - 1
    );
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Link to={`/listing/${listing.id}`} className="group block">
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-gray-100">
        <img
          src={listing.images[currentImageIndex]}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Image Navigation */}
        {listing.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              ←
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              →
            </button>
          </>
        )}

        {/* Wishlist Button */}
        <Button
          size="sm"
          variant="ghost"
          onClick={toggleWishlist}
          className="absolute top-3 right-3 w-8 h-8 p-0 bg-transparent hover:bg-white/20"
        >
          <Heart 
            size={16} 
            className={`transition-colors duration-200 ${
              isWishlisted ? 'fill-red-500 text-red-500' : 'text-white hover:text-gray-300'
            }`}
          />
        </Button>

        {/* Host Badge */}
        {listing.host.isSuperhost && (
          <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-md text-xs font-semibold text-gray-900">
            Superhost
          </div>
        )}

        {/* Image Dots */}
        {listing.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1">
            {listing.images.map((_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Listing Info */}
      <div className="space-y-1">
        {/* Location and Rating */}
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-gray-900 group-hover:underline line-clamp-1">
            {listing.location}
          </h3>
          <div className="flex items-center space-x-1 ml-2">
            <Star size={12} className="fill-current text-gray-900" />
            <span className="text-sm font-medium">{listing.rating}</span>
          </div>
        </div>

        {/* Title */}
        <p className="text-gray-600 text-sm line-clamp-1">
          {listing.title}
        </p>

        {/* Details */}
        <p className="text-gray-600 text-sm">
          {listing.guests} guests · {listing.bedrooms} bedrooms · {listing.bathrooms} bathrooms
        </p>

        {/* Price */}
        <div className="flex items-baseline space-x-1 mt-2">
          <span className="font-semibold text-gray-900">
            ${listing.price}
          </span>
          <span className="text-gray-600 text-sm">night</span>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;