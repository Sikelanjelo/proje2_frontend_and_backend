import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import SearchResults from "./pages/SearchResults";
import ListingDetails from "./pages/ListingDetails";
import ExperiencesPage from "./pages/ExperiencesPage";
import ServicesPage from "./pages/ServicesPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import TripsPage from "./pages/TripsPage";
import WishlistsPage from "./pages/WishlistsPage";
import MessagesPage from "./pages/MessagesPage";
import HostPage from "./pages/HostPage";
import "./App.css";
import "./i18n"; // Initialize i18n

function App() {
  return (
    <div className="App min-h-screen bg-white">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/listing/:id" element={<ListingDetails />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/trips" element={<TripsPage />} />
            <Route path="/wishlists" element={<WishlistsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/host" element={<HostPage />} />
          </Routes>
          <Toaster />
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;