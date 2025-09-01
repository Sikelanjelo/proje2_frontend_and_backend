import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import ListingCard from "../components/ListingCard";
import MapView from "../components/MapView";
import FilterBar from "../components/FilterBar";
import { listingsService } from "../services/listings";
import { Button } from "../components/ui/button";
import { Map, List } from "lucide-react";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [showMap, setShowMap] = useState(false);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const location = searchParams.get('location') || '';
  const checkin = searchParams.get('checkin') || '';
  const checkout = searchParams.get('checkout') || '';
  const adults = parseInt(searchParams.get('adults')) || 1;
  const children = parseInt(searchParams.get('children')) || 0;
  const infants = parseInt(searchParams.get('infants')) || 0;

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Build search parameters
        const searchFilters = {};
        
        if (location) {
          searchFilters.location = location;
        }
        
        if (checkin) {
          searchFilters.checkin = checkin;
        }
        
        if (checkout) {
          searchFilters.checkout = checkout;
        }
        
        if (adults > 0) {
          searchFilters.adults = adults;
        }
        
        if (children > 0) {
          searchFilters.children = children;
        }
        
        if (infants > 0) {
          searchFilters.infants = infants;
        }

        const result = await listingsService.searchListings(searchFilters);
        
        if (result.success) {
          setFilteredListings(result.listings);
        } else {
          setError(result.error);
          setFilteredListings([]);
        }
      } catch (err) {
        setError('Failed to fetch listings');
        setFilteredListings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, [searchParams, location, checkin, checkout, adults, children, infants]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Search Bar */}
      <div className="sticky top-20 z-40 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <SearchBar variant="compact" />
        </div>
      </div>

      <div className="flex">
        {/* Filters and Results */}
        <div className={`${showMap ? 'w-1/2' : 'w-full'} transition-all duration-300`}>
          {/* Filter Bar */}
          <div className="px-4 sm:px-6 lg:px-8 py-4 border-b border-gray-200">
            <FilterBar />
          </div>

          {/* Results Header */}
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                  {location ? `Stays in ${location}` : 'Search results'}
                </h1>
                <p className="text-gray-600 mt-1">
                  {loading ? 'Loading...' : (
                    <>
                      {filteredListings.length} {filteredListings.length === 1 ? 'stay' : 'stays'} 
                      {checkin && checkout && ` · ${checkin} – ${checkout}`}
                      {(adults + children) > 0 && ` · ${adults + children} guest${(adults + children) > 1 ? 's' : ''}`}
                    </>
                  )}
                </p>
              </div>
              
              <Button
                variant="outline"
                onClick={() => setShowMap(!showMap)}
                className="flex items-center space-x-2 rounded-full"
              >
                {showMap ? <List size={16} /> : <Map size={16} />}
                <span>{showMap ? 'Show list' : 'Show map'}</span>
              </Button>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-square bg-gray-200 rounded-xl mb-3"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">❌</div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Something went wrong
                </h2>
                <p className="text-gray-600 mb-4">{error}</p>
                <Button onClick={() => window.location.reload()}>
                  Try again
                </Button>
              </div>
            )}

            {/* Listings Grid */}
            {!loading && !error && filteredListings.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredListings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            )}

            {/* No Results */}
            {!loading && !error && filteredListings.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  No results found
                </h2>
                <p className="text-gray-600">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Map View */}
        {showMap && (
          <div className="w-1/2 sticky top-36 h-screen">
            <MapView listings={filteredListings} />
          </div>
        )}
      </div>
    </div>
  );
};

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Search Bar */}
      <div className="sticky top-20 z-40 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <SearchBar variant="compact" />
        </div>
      </div>

      <div className="flex">
        {/* Filters and Results */}
        <div className={`${showMap ? 'w-1/2' : 'w-full'} transition-all duration-300`}>
          {/* Filter Bar */}
          <div className="px-4 sm:px-6 lg:px-8 py-4 border-b border-gray-200">
            <FilterBar />
          </div>

          {/* Results Header */}
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                  {location ? `Stays in ${location}` : 'Search results'}
                </h1>
                <p className="text-gray-600 mt-1">
                  {filteredListings.length} {filteredListings.length === 1 ? 'stay' : 'stays'} 
                  {checkin && checkout && ` · ${checkin} – ${checkout}`}
                  {(adults + children) > 0 && ` · ${adults + children} guest${(adults + children) > 1 ? 's' : ''}`}
                </p>
              </div>
              
              <Button
                variant="outline"
                onClick={() => setShowMap(!showMap)}
                className="flex items-center space-x-2 rounded-full"
              >
                {showMap ? <List size={16} /> : <Map size={16} />}
                <span>{showMap ? 'Show list' : 'Show map'}</span>
              </Button>
            </div>

            {/* Listings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>

            {/* No Results */}
            {filteredListings.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  No results found
                </h2>
                <p className="text-gray-600">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Map View */}
        {showMap && (
          <div className="w-1/2 sticky top-36 h-screen">
            <MapView listings={filteredListings} />
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;