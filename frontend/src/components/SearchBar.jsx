import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Search, Users, CalendarIcon, Minus, Plus } from "lucide-react";
import { format } from "date-fns";

const SearchBar = ({ variant = "default" }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    where: "",
    checkIn: null,
    checkOut: null,
    guests: { adults: 1, children: 0, infants: 0 }
  });

  const [showCalendar, setShowCalendar] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [calendarMode, setCalendarMode] = useState("checkin");

  const totalGuests = searchData.guests.adults + searchData.guests.children;

  const updateGuests = (type, operation) => {
    setSearchData(prev => ({
      ...prev,
      guests: {
        ...prev.guests,
        [type]: operation === "add" 
          ? prev.guests[type] + 1 
          : Math.max(type === "adults" ? 1 : 0, prev.guests[type] - 1)
      }
    }));
  };

  const handleSearch = () => {
    const searchParams = new URLSearchParams({
      location: searchData.where,
      checkin: searchData.checkIn ? format(searchData.checkIn, "yyyy-MM-dd") : "",
      checkout: searchData.checkOut ? format(searchData.checkOut, "yyyy-MM-dd") : "",
      adults: searchData.guests.adults.toString(),
      children: searchData.guests.children.toString(),
      infants: searchData.guests.infants.toString()
    });
    
    navigate(`/search?${searchParams.toString()}`);
  };

  const isCompact = variant === "compact";

  if (isCompact) {
    return (
      <div className="bg-white rounded-full shadow-lg border border-gray-200 flex items-center px-2 py-2 max-w-md mx-auto">
        <Input
          placeholder={t("search.searchDestinations")}
          className="border-0 focus-visible:ring-0 text-sm font-medium flex-1"
          value={searchData.where}
          onChange={(e) => setSearchData(prev => ({ ...prev, where: e.target.value }))}
        />
        <Button 
          size="sm" 
          className="bg-[#FF5A5F] hover:bg-[#E00007] rounded-full w-8 h-8 p-0"
          onClick={handleSearch}
        >
          <Search size={16} />
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-full shadow-xl border border-gray-200 flex items-center max-w-4xl mx-auto">
      {/* Where */}
      <div className="flex-1 px-8 py-4 border-r border-gray-200">
        <label className="block text-xs font-semibold text-gray-900 mb-1">{t("search.where")}</label>
        <Input
          placeholder={t("search.searchDestinations")}
          className="border-0 focus-visible:ring-0 text-sm placeholder-gray-400 p-0 h-6"
          value={searchData.where}
          onChange={(e) => setSearchData(prev => ({ ...prev, where: e.target.value }))}
        />
      </div>

      {/* Check in */}
      <Popover open={showCalendar && calendarMode === "checkin"} onOpenChange={(open) => {
        setShowCalendar(open);
        if (open) setCalendarMode("checkin");
      }}>
        <PopoverTrigger asChild>
          <div className="flex-1 px-8 py-4 border-r border-gray-200 cursor-pointer hover:bg-gray-50 rounded-l-none transition-colors">
            <label className="block text-xs font-semibold text-gray-900 mb-1">{t("search.checkIn")}</label>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">
                {searchData.checkIn ? format(searchData.checkIn, "MMM dd") : t("search.addDates")}
              </span>
              <CalendarIcon size={14} className="text-gray-400" />
            </div>
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={searchData.checkIn}
            onSelect={(date) => {
              setSearchData(prev => ({ ...prev, checkIn: date }));
              setCalendarMode("checkout");
            }}
            className="rounded-md border-0"
            disabled={(date) => date < new Date()}
          />
        </PopoverContent>
      </Popover>

      {/* Check out */}
      <Popover open={showCalendar && calendarMode === "checkout"} onOpenChange={(open) => {
        setShowCalendar(open);
        if (open) setCalendarMode("checkout");
      }}>
        <PopoverTrigger asChild>
          <div className="flex-1 px-8 py-4 border-r border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
            <label className="block text-xs font-semibold text-gray-900 mb-1">{t("search.checkOut")}</label>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">
                {searchData.checkOut ? format(searchData.checkOut, "MMM dd") : t("search.addDates")}
              </span>
              <CalendarIcon size={14} className="text-gray-400" />
            </div>
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={searchData.checkOut}
            onSelect={(date) => {
              setSearchData(prev => ({ ...prev, checkOut: date }));
              setShowCalendar(false);
            }}
            className="rounded-md border-0"
            disabled={(date) => date < (searchData.checkIn || new Date())}
          />
        </PopoverContent>
      </Popover>

      {/* Who */}
      <Popover open={showGuestPicker} onOpenChange={setShowGuestPicker}>
        <PopoverTrigger asChild>
          <div className="flex-1 px-8 py-4 cursor-pointer hover:bg-gray-50 rounded-r-full transition-colors">
            <label className="block text-xs font-semibold text-gray-900 mb-1">{t("search.who")}</label>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">
                {totalGuests > 0 
                  ? `${totalGuests} ${totalGuests > 1 ? t("search.guests") : t("search.guest")}`
                  : t("search.addGuests")
                }
                {searchData.guests.infants > 0 && `, ${searchData.guests.infants} ${searchData.guests.infants > 1 ? t("listing.infants") : t("listing.infants").slice(0, -1)}`}
              </span>
              <Users size={14} className="text-gray-400" />
            </div>
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-6" align="end">
          <div className="space-y-6">
            {/* Adults */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">{t("listing.adults")}</div>
                <div className="text-sm text-gray-500">{t("listing.agesAbove13")}</div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full w-8 h-8 p-0"
                  onClick={() => updateGuests("adults", "subtract")}
                  disabled={searchData.guests.adults <= 1}
                >
                  <Minus size={14} />
                </Button>
                <span className="w-8 text-center font-medium">{searchData.guests.adults}</span>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full w-8 h-8 p-0"
                  onClick={() => updateGuests("adults", "add")}
                >
                  <Plus size={14} />
                </Button>
              </div>
            </div>

            {/* Children */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">{t("listing.children")}</div>
                <div className="text-sm text-gray-500">{t("listing.ages2to12")}</div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full w-8 h-8 p-0"
                  onClick={() => updateGuests("children", "subtract")}
                  disabled={searchData.guests.children <= 0}
                >
                  <Minus size={14} />
                </Button>
                <span className="w-8 text-center font-medium">{searchData.guests.children}</span>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full w-8 h-8 p-0"
                  onClick={() => updateGuests("children", "add")}
                >
                  <Plus size={14} />
                </Button>
              </div>
            </div>

            {/* Infants */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">{t("listing.infants")}</div>
                <div className="text-sm text-gray-500">{t("listing.under2")}</div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full w-8 h-8 p-0"
                  onClick={() => updateGuests("infants", "subtract")}
                  disabled={searchData.guests.infants <= 0}
                >
                  <Minus size={14} />
                </Button>
                <span className="w-8 text-center font-medium">{searchData.guests.infants}</span>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full w-8 h-8 p-0"
                  onClick={() => updateGuests("infants", "add")}
                >
                  <Plus size={14} />
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Search button */}
      <Button 
        className="bg-[#FF5A5F] hover:bg-[#E00007] rounded-full w-12 h-12 p-0 mr-2"
        onClick={handleSearch}
      >
        <Search size={20} />
      </Button>
    </div>
  );
};

export default SearchBar;