import React from "react";

const MapView = ({ listings }) => {
  return (
    <div className="w-full h-full bg-gray-100 relative overflow-hidden">
      {/* Mock Map Background */}
      <div 
        className="w-full h-full bg-gradient-to-br from-blue-100 via-green-50 to-yellow-50"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 60%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)
          `
        }}
      />
      
      {/* Map Controls */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-md p-2 space-y-2">
        <button className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded">
          +
        </button>
        <button className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded">
          −
        </button>
      </div>

      {/* Listing Markers */}
      {listings.map((listing, index) => (
        <div
          key={listing.id}
          className="absolute bg-white rounded-lg shadow-lg px-3 py-2 cursor-pointer hover:scale-105 transition-transform duration-200 border-2 border-gray-900"
          style={{
            left: `${20 + (index % 4) * 20}%`,
            top: `${20 + Math.floor(index / 4) * 15}%`
          }}
        >
          <div className="text-sm font-semibold text-gray-900">
            ${listing.price}
          </div>
        </div>
      ))}

      {/* Map Attribution */}
      <div className="absolute bottom-4 right-4 text-xs text-gray-500 bg-white/80 px-2 py-1 rounded">
        © Interactive Map
      </div>
    </div>
  );
};

export default MapView;