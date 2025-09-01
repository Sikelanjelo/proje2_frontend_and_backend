import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CategoryTabs from "../components/CategoryTabs";
import DestinationCards from "../components/DestinationCards";
import Footer from "../components/Footer";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 pt-8 pb-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t("home.heroTitle")}
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t("home.heroSubtitle")}
            </p>
          </div>
          
          <SearchBar />
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <CategoryTabs />
        </div>
      </section>

      {/* Inspiration Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">
            {t("home.inspirationTitle")}
          </h2>
          <DestinationCards />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;