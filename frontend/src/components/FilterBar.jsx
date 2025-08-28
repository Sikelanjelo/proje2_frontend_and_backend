import React, { useState } from "react";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from "./ui/popover";
import { 
  Filter, 
  DollarSign, 
  Users, 
  Bed, 
  Home, 
  Wifi, 
  Car 
} from "lucide-react";

const FilterBar = () => {
  const [priceRange, setPriceRange] = useState([50, 500]);
  const [selectedFilters, setSelectedFilters] = useState({});

  const filterOptions = [
    {
      id: "price",
      label: "Price range",
      icon: DollarSign,
      content: (
        <div className="w-80 p-4">
          <div className="mb-4">
            <h3 className="font-semibold mb-3">Price range per night</h3>
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={1000}
              min={10}
              step={10}
              className="mb-4"
            />
            <div className="flex justify-between">
              <div className="text-sm text-gray-600">
                Min: ${priceRange[0]}
              </div>
              <div className="text-sm text-gray-600">
                Max: ${priceRange[1]}
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "type",
      label: "Type of place",
      icon: Home,
      content: (
        <div className="w-80 p-4">
          <h3 className="font-semibold mb-3">Type of place</h3>
          <div className="space-y-2">
            {["Entire place", "Private room", "Shared room"].map((type) => (
              <label key={type} className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">{type}</span>
              </label>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "rooms",
      label: "Rooms and beds",
      icon: Bed,
      content: (
        <div className="w-80 p-4">
          <h3 className="font-semibold mb-3">Rooms and beds</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Bedrooms</label>
              <div className="flex space-x-2 mt-2">
                {["Any", "1", "2", "3", "4", "5+"].map((num) => (
                  <Button key={num} variant="outline" size="sm" className="rounded-full">
                    {num}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Bathrooms</label>
              <div className="flex space-x-2 mt-2">
                {["Any", "1", "2", "3", "4+"].map((num) => (
                  <Button key={num} variant="outline" size="sm" className="rounded-full">
                    {num}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "amenities",
      label: "Amenities",
      icon: Wifi,
      content: (
        <div className="w-80 p-4">
          <h3 className="font-semibold mb-3">Amenities</h3>
          <div className="space-y-2">
            {[
              "WiFi", "Kitchen", "Parking", "Pool", "Air conditioning",
              "Washer", "Hot tub", "Gym", "Pets allowed"
            ].map((amenity) => (
              <label key={amenity} className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">{amenity}</span>
              </label>
            ))}
          </div>
        </div>
      )
    }
  ];

  const quickFilters = [
    "Instant Book",
    "Superhost",
    "Guest favorites",
    "Self check-in",
    "Pets allowed"
  ];

  return (
    <div className="flex items-center space-x-3 overflow-x-auto pb-2">
      {/* Quick Filters */}
      {quickFilters.map((filter) => (
        <Button
          key={filter}
          variant="outline"
          size="sm"
          className="whitespace-nowrap rounded-full border-gray-300 hover:border-gray-900 transition-colors"
        >
          {filter}
        </Button>
      ))}

      {/* Advanced Filters */}
      {filterOptions.map((option) => {
        const IconComponent = option.icon;
        return (
          <Popover key={option.id}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="whitespace-nowrap rounded-full border-gray-300 hover:border-gray-900 transition-colors flex items-center space-x-2"
              >
                <IconComponent size={14} />
                <span>{option.label}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              {option.content}
            </PopoverContent>
          </Popover>
        );
      })}

      {/* More Filters */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="whitespace-nowrap rounded-full border-gray-300 hover:border-gray-900 transition-colors flex items-center space-x-2"
          >
            <Filter size={14} />
            <span>Filters</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-96 p-6" align="end">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-3">Property type</h3>
              <div className="grid grid-cols-2 gap-2">
                {["House", "Apartment", "Guesthouse", "Hotel"].map((type) => (
                  <Button key={type} variant="outline" size="sm" className="rounded-lg">
                    {type}
                  </Button>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-medium mb-3">Booking options</h3>
              <div className="space-y-2">
                {["Instant Book", "Self check-in", "Allows pets"].map((option) => (
                  <label key={option} className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex space-x-3 mt-6 pt-4 border-t">
            <Button variant="outline" className="flex-1">
              Clear all
            </Button>
            <Button className="flex-1 bg-gray-900 hover:bg-gray-800">
              Show results
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default FilterBar;