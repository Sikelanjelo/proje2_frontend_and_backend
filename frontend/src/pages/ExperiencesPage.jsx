import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { 
  Search, 
  Star, 
  Clock, 
  Users, 
  MapPin, 
  Calendar,
  Filter,
  Heart
} from "lucide-react";

const ExperiencesPage = () => {
  const { t, i18n } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: i18n.language === 'tr' ? "Tümü" : "All", icon: "🌟" },
    { id: "culture", name: i18n.language === 'tr' ? "Kültür" : "Arts & culture", icon: "🎭" },
    { id: "food", name: i18n.language === 'tr' ? "Yemek & İçecek" : "Food & drink", icon: "🍷" },
    { id: "nature", name: i18n.language === 'tr' ? "Doğa & Açık Hava" : "Nature & outdoors", icon: "🏔️" },
    { id: "wellness", name: i18n.language === 'tr' ? "Sağlık & Zindelik" : "Wellness", icon: "🧘" },
    { id: "sports", name: i18n.language === 'tr' ? "Spor" : "Sports", icon: "⚽" },
    { id: "entertainment", name: i18n.language === 'tr' ? "Eğlence" : "Entertainment", icon: "🎪" }
  ];

  const featuredExperiences = [
    {
      id: 1,
      title: i18n.language === 'tr' ? "Boğaz'da Gün Batımı Yacht Turu" : "Bosphorus Sunset Yacht Tour",
      location: "Istanbul, Turkey",
      duration: i18n.language === 'tr' ? "3 saat" : "3 hours",
      price: 89,
      rating: 4.95,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      host: {
        name: "Mehmet",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
      },
      category: "culture",
      isOnline: false,
      groupSize: "8-12",
      languages: ["Turkish", "English"],
      description: i18n.language === 'tr' 
        ? "İstanbul Boğazı'nın büyüleyici güzelliklerini lüks yatta keşfedin. Gün batımında şehrin siluetini izleyin."
        : "Discover the enchanting beauty of the Istanbul Bosphorus on a luxury yacht. Watch the city silhouette at sunset."
    },
    {
      id: 2,
      title: i18n.language === 'tr' ? "Kapadokya Sıcak Hava Balonu Deneyimi" : "Cappadocia Hot Air Balloon Experience",
      location: "Göreme, Cappadocia, Turkey",
      duration: i18n.language === 'tr' ? "4 saat" : "4 hours",
      price: 180,
      rating: 4.92,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73bb4?w=400&h=300&fit=crop",
      host: {
        name: "Ahmet",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
      },
      category: "nature",
      isOnline: false,
      groupSize: "4-16",
      languages: ["Turkish", "English", "German"],
      description: i18n.language === 'tr'
        ? "Kapadokya'nın peri bacalarını ve vadilerini sıcak hava balonuyla gökyüzünden keşfedin."
        : "Discover Cappadocia's fairy chimneys and valleys from the sky in a hot air balloon."
    },
    {
      id: 3,
      title: i18n.language === 'tr' ? "Geleneksel Türk Mutfağı Workshop'u" : "Traditional Turkish Cooking Workshop",
      location: "Istanbul, Turkey",
      duration: i18n.language === 'tr' ? "2.5 saat" : "2.5 hours",
      price: 65,
      rating: 4.88,
      reviews: 342,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      host: {
        name: "Fatma",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop"
      },
      category: "food",
      isOnline: false,
      groupSize: "2-8",
      languages: ["Turkish", "English"],
      description: i18n.language === 'tr'
        ? "Geleneksel Türk yemeklerini yapmayı öğrenin. Baklava, kebab ve daha fazlası!"
        : "Learn to make traditional Turkish dishes. Baklava, kebab and more!"
    },
    {
      id: 4,
      title: i18n.language === 'tr' ? "Whirling Dervishes Sema Gösterisi" : "Whirling Dervishes Sema Ceremony",
      location: "Konya, Turkey",
      duration: i18n.language === 'tr' ? "1.5 saat" : "1.5 hours",
      price: 45,
      rating: 4.91,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=400&h=300&fit=crop",
      host: {
        name: "Ali",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
      },
      category: "culture",
      isOnline: false,
      groupSize: "10-50",
      languages: ["Turkish", "English", "Arabic"],
      description: i18n.language === 'tr'
        ? "Mistik Mevlevi sema gösterisini izleyin ve Sufi kültürünü keşfedin."
        : "Watch the mystical Mevlevi sema ceremony and discover Sufi culture."
    },
    {
      id: 5,
      title: i18n.language === 'tr' ? "Hamam & Türk Banyosu Deneyimi" : "Traditional Turkish Bath & Hammam Experience",
      location: "Istanbul, Turkey",
      duration: i18n.language === 'tr' ? "2 saat" : "2 hours",
      price: 85,
      rating: 4.85,
      reviews: 423,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      host: {
        name: "Zeynep",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
      },
      category: "wellness",
      isOnline: false,
      groupSize: "1-4", 
      languages: ["Turkish", "English"],
      description: i18n.language === 'tr'
        ? "Geleneksel Türk hamamında tamamen rahatlayın. Masaj ve kese dahil."
        : "Relax completely in a traditional Turkish hammam. Massage and scrub included."
    },
    {
      id: 6,
      title: i18n.language === 'tr' ? "İstanbul Sokak Sanatı Turu" : "Istanbul Street Art Tour",
      location: "Istanbul, Turkey", 
      duration: i18n.language === 'tr' ? "3 saat" : "3 hours",
      price: 35,
      rating: 4.76,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
      host: {
        name: "Burak",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
      },
      category: "culture",
      isOnline: false,
      groupSize: "5-15",
      languages: ["Turkish", "English"],
      description: i18n.language === 'tr'
        ? "İstanbul'un renkli sokak sanatı sahnesini keşfedin ve yerel sanatçılarla tanışın."
        : "Discover Istanbul's vibrant street art scene and meet local artists."
    }
  ];

  const filteredExperiences = featuredExperiences.filter(exp => 
    (selectedCategory === "all" || exp.category === selectedCategory) &&
    (searchQuery === "" || exp.title.toLowerCase().includes(searchQuery.toLowerCase()) || exp.location.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {i18n.language === 'tr' ? "Unutulmaz Deneyimler" : "Unforgettable Experiences"}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {i18n.language === 'tr' 
              ? "Yerel ev sahipleri tarafından sunulan benzersiz aktiviteler ve kültürel deneyimler keşfedin"
              : "Discover unique activities and cultural experiences hosted by locals"
            }
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto bg-white rounded-full p-2 flex items-center">
            <div className="flex-1 px-4">
              <Input
                placeholder={i18n.language === 'tr' ? "Deneyim veya lokasyon arayın..." : "Search experiences or locations..."}
                className="border-0 focus-visible:ring-0 text-gray-900"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="bg-[#FF5A5F] hover:bg-[#E00007] rounded-full px-6">
              <Search size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-6 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "ghost"}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === category.id 
                    ? "bg-gray-900 text-white hover:bg-gray-800" 
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="font-medium">{category.name}</span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Badge */}
      <section className="py-6 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-3">
            <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 text-sm font-semibold">
              ⭐ {i18n.language === 'tr' ? "ÖZEL KOLEKSYON" : "FEATURED COLLECTION"}
            </Badge>
            <span className="text-gray-700 font-medium">
              {i18n.language === 'tr' ? "Türkiye'nin En İyi Deneyimleri" : "Turkey's Best Experiences"}
            </span>
          </div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">
              {i18n.language === 'tr' ? "Öne Çıkan Deneyimler" : "Featured Experiences"}
            </h2>
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter size={16} />
              <span>{i18n.language === 'tr' ? "Filtreler" : "Filters"}</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExperiences.map((experience) => (
              <Card key={experience.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
                <div className="relative">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-3 right-3 w-8 h-8 p-0 bg-white/80 hover:bg-white rounded-full"
                  >
                    <Heart size={16} className="text-gray-600" />
                  </Button>
                  
                  {experience.isOnline && (
                    <Badge className="absolute top-3 left-3 bg-green-500 text-white">
                      {i18n.language === 'tr' ? "Online" : "Online"}
                    </Badge>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center space-x-1">
                      <Star size={14} className="fill-current text-yellow-400" />
                      <span className="text-sm font-medium">{experience.rating}</span>
                      <span className="text-sm text-gray-500">({experience.reviews})</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <MapPin size={12} />
                      <span className="text-sm">{experience.location}</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {experience.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {experience.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{experience.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users size={14} />
                      <span>{i18n.language === 'tr' ? "Grup: " : "Group: "}{experience.groupSize}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <img
                        src={experience.host.avatar}
                        alt={experience.host.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <span className="text-sm text-gray-700">{experience.host.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        ${experience.price}
                      </div>
                      <div className="text-xs text-gray-500">
                        {i18n.language === 'tr' ? "kişi başı" : "per person"}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ExperiencesPage;