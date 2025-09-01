import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { 
  Home, 
  Sparkles, 
  Wrench, 
  Users, 
  User, 
  Menu
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "./ui/dropdown-menu";
import LanguageSwitcher from "./LanguageSwitcher";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { t } = useTranslation();
  const { isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("homes");
  const navigate = useNavigate();

  const navItems = [
    { 
      id: "homes", 
      label: t("nav.homes"), 
      icon: Home, 
      path: "/" 
    },
    { 
      id: "experiences", 
      label: t("nav.experiences"), 
      icon: Sparkles, 
      path: "/experiences",
      isNew: true 
    },
    { 
      id: "services", 
      label: t("nav.services"), 
      icon: Wrench, 
      path: "/services",
      isNew: true 
    }
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-2xl font-bold text-[#FF5A5F]">
              airbnb
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    navigate(item.path);
                  }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 relative ${
                    activeTab === item.id
                      ? "text-gray-900 bg-gray-50"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <IconComponent size={16} />
                  <span className="font-medium">{item.label}</span>
                  {item.isNew && (
                    <span className="absolute -top-1 -right-1 bg-[#FF5A5F] text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                      NEW
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right side menu */}
          <div className="flex items-center space-x-4">
            <Link
              to="/host"
              className="hidden md:block text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-full transition-colors duration-200 font-medium"
            >
              {t("nav.becomeHost")}
            </Link>
            
            <LanguageSwitcher />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="outline" 
                  className="flex items-center space-x-2 rounded-full border-gray-300 hover:shadow-md transition-shadow duration-200 px-4 py-2"
                >
                  <Menu size={16} />
                  <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center">
                    <User size={16} className="text-white" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {!isAuthenticated ? (
                  <>
                    <DropdownMenuItem onClick={() => navigate('/login')}>
                      <span className="font-medium">{t("nav.signUp")}</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/login')}>
                      {t("nav.login")}
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem onClick={() => navigate('/profile')}>
                      {t("profile.profile")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/trips')}>
                      {t("trips.trips")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/wishlists')}>
                      {t("wishlists.wishlists")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/messages')}>
                      {t("messages.messages")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout}>
                      {t("auth.logOut") || "Log out"}
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuItem onClick={() => navigate('/host')}>
                  {t("nav.airbnbYourHome")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/host')}>
                  {t("nav.airbnbYourExperience")}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  {t("nav.helpCenter")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;