import React from "react";
import { destinations } from "../data/mockData";

const DestinationCards = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
      {destinations.map((destination) => (
        <div 
          key={destination.id}
          className="group cursor-pointer transition-transform duration-200 hover:scale-105"
        >
          <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-gray-100">
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">
              {destination.name}
            </h3>
            <p className="text-sm text-gray-500">
              {destination.type}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DestinationCards;