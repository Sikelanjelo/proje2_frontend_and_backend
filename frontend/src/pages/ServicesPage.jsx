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
  MapPin, 
  Shield,
  Clock,
  CheckCircle,
  Heart,
  Filter
} from "lucide-react";

const ServicesPage = () => {
  const { t, i18n } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: i18n.language === 'tr' ? "Tümü" : "All Services", icon: "⚡" },
    { id: "photography", name: i18n.language === 'tr' ? "Fotoğrafçılık" : "Photography", icon: "📸" },
    { id: "chef", name: i18n.language === 'tr' ? "Özel Aşçı" : "Private Chef", icon: "👨‍🍳" },
    { id: "massage", name: i18n.language === 'tr' ? "Masaj & SPA" : "Massage & Spa", icon: "💆‍♀️" },
    { id: "fitness", name: i18n.language === 'tr' ? "Fitness & Yoga" : "Fitness & Yoga", icon: "🧘‍♀️" },
    { id: "transportation", name: i18n.language === 'tr' ? "Ulaşım" : "Transportation", icon: "🚗" },
    { id: "childcare", name: i18n.language === 'tr' ? "Çocuk Bakımı" : "Childcare", icon: "👶" },
    { id: "cleaning", name: i18n.language === 'tr' ? "Temizlik" : "Cleaning", icon: "🧹" }
  ];

  const featuredServices = [
    {
      id: 1,
      title: i18n.language === 'tr' ? "Profesyonel Seyahat Fotoğrafçısı" : "Professional Travel Photographer",
      location: "Istanbul, Turkey",
      price: 150,
      priceUnit: i18n.language === 'tr' ? "saat" : "hour",
      rating: 4.95,
      reviews: 127,
      image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop",
      provider: {
        name: "Emre Kaya",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        verified: true,
        responseTime: i18n.language === 'tr' ? "1 saat içinde" : "within 1 hour"
      },
      category: "photography",
      instantBooking: true,
      languages: ["Turkish", "English", "German"],
      description: i18n.language === 'tr'
        ? "İstanbul'daki unutulmaz anlarınızı profesyonel fotoğraflarla ölümsüzleştirin. Boğaz, Sultanahmet ve diğer ikonik lokasyonlarda çekim."
        : "Capture your unforgettable moments in Istanbul with professional photography. Shoots at Bosphorus, Sultanahmet and other iconic locations.",
      features: [
        i18n.language === 'tr' ? "50+ düzenlenmiş fotoğraf" : "50+ edited photos",
        i18n.language === 'tr' ? "Tüm çözünürlüklerde teslimat" : "All resolutions delivery", 
        i18n.language === 'tr' ? "24 saat içinde teslimat" : "24-hour delivery",
        i18n.language === 'tr' ? "Lokasyon önerileri" : "Location recommendations"
      ]
    },
    {
      id: 2,
      title: i18n.language === 'tr' ? "Geleneksel Türk Mutfağı Özel Aşçısı" : "Traditional Turkish Cuisine Private Chef",
      location: "Istanbul, Turkey",
      price: 200,
      priceUnit: i18n.language === 'tr' ? "kişi" : "person",
      rating: 4.88,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      provider: {
        name: "Chef Ayşe Demir",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop",
        verified: true,
        responseTime: i18n.language === 'tr' ? "2 saat içinde" : "within 2 hours"
      },
      category: "chef",
      instantBooking: false,
      languages: ["Turkish", "English"],
      description: i18n.language === 'tr'
        ? "Evinizde veya kiralık yerinizde otantik Türk yemekleri deneyimi yaşayın. Profesyonel aşçı hizmeti ve özel menüler."
        : "Experience authentic Turkish cuisine at your home or rental. Professional chef service with custom menus.",
      features: [
        i18n.language === 'tr' ? "Malzeme alışverişi dahil" : "Grocery shopping included",
        i18n.language === 'tr' ? "3 çeşit ana yemek" : "3-course main dishes",
        i18n.language === 'tr' ? "Vegetarian seçenekleri" : "Vegetarian options",
        i18n.language === 'tr' ? "Temizlik hizmeti" : "Cleanup service"
      ]
    },
    {
      id: 3,
      title: i18n.language === 'tr' ? "Lüks Spa & Masaj Hizmeti" : "Luxury Spa & Massage Service",
      location: "Cappadocia, Turkey",
      price: 120,
      priceUnit: i18n.language === 'tr' ? "seans" : "session",
      rating: 4.92,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      provider: {
        name: "Zeynep Wellness",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        verified: true,
        responseTime: i18n.language === 'tr' ? "30 dakika içinde" : "within 30 minutes"
      },
      category: "massage",
      instantBooking: true,
      languages: ["Turkish", "English", "Russian"],
      description: i18n.language === 'tr'
        ? "Kapadokya'nın büyülü atmosferinde rahatlayın. Profesyonel masaj ve spa hizmetleri konakladığınız yerde."
        : "Relax in Cappadocia's magical atmosphere. Professional massage and spa services at your accommodation.",
      features: [
        i18n.language === 'tr' ? "90 dakika tam masaj" : "90-minute full massage",
        i18n.language === 'tr' ? "Aromaterapi yağları" : "Aromatherapy oils",
        i18n.language === 'tr' ? "Gevşeme müziği" : "Relaxation music", 
        i18n.language === 'tr' ? "Çay & tatlı ikramı" : "Tea & sweets service"
      ]
    },
    {
      id: 4,
      title: i18n.language === 'tr' ? "Kişisel Fitness & Yoga Antrenörü" : "Personal Fitness & Yoga Trainer",
      location: "Antalya, Turkey",
      price: 80,
      priceUnit: i18n.language === 'tr' ? "saat" : "hour",
      rating: 4.85,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      provider: {
        name: "Trainer Burak",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        verified: true,
        responseTime: i18n.language === 'tr' ? "1 saat içinde" : "within 1 hour"
      },
      category: "fitness",
      instantBooking: true,
      languages: ["Turkish", "English"],
      description: i18n.language === 'tr'
        ? "Antalya'nın güzel sahillerinde veya kaldığınız yerde kişisel fitness ve yoga seansları. Tüm seviyeler için uygun."
        : "Personal fitness and yoga sessions on Antalya's beautiful beaches or at your location. Suitable for all levels.",
      features: [
        i18n.language === 'tr' ? "Kişiselleştirilmiş program" : "Personalized program",
        i18n.language === 'tr' ? "Ekipman dahil" : "Equipment included",
        i18n.language === 'tr' ? "Beslenme tavsiyeleri" : "Nutrition advice",
        i18n.language === 'tr' ? "Sahil lokasyonu" : "Beach location"
      ]
    },
    {
      id: 5,
      title: i18n.language === 'tr' ? "VIP Havalimanı Transfer Hizmeti" : "VIP Airport Transfer Service",
      location: "Istanbul, Turkey",
      price: 85,
      priceUnit: i18n.language === 'tr' ? "transfer" : "transfer",
      rating: 4.91,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop",
      provider: {
        name: "Premium Transfer",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        verified: true,
        responseTime: i18n.language === 'tr' ? "Anında" : "Instant"
      },
      category: "transportation",
      instantBooking: true,
      languages: ["Turkish", "English", "Arabic"],
      description: i18n.language === 'tr'
        ? "İstanbul havalimanından konaklamanıza konforlu ve güvenli ulaşım. Mercedes Vito ve profesyonel şoför hizmeti."
        : "Comfortable and safe transportation from Istanbul airport to your accommodation. Mercedes Vito with professional driver service.",
      features: [
        i18n.language === 'tr' ? "Mercedes Vito araç" : "Mercedes Vito vehicle",
        i18n.language === 'tr' ? "Profesyonel şoför" : "Professional driver",
        i18n.language === 'tr' ? "Ücretsiz bekleme" : "Free waiting time",
        i18n.language === 'tr' ? "Su & ikram" : "Water & refreshments"
      ]
    },
    {
      id: 6,
      title: i18n.language === 'tr' ? "Profesyonel Çocuk Bakımı" : "Professional Childcare Service",
      location: "Bodrum, Turkey",
      price: 25,
      priceUnit: i18n.language === 'tr' ? "saat" : "hour",
      rating: 4.97,
      reviews: 78,
      image: "https://images.unsplash.com/photo-1551847020-8b5d11c7b696?w=400&h=300&fit=crop",
      provider: {
        name: "Çocuk Bakım Uzmanı Elif",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        verified: true,
        responseTime: i18n.language === 'tr' ? "2 saat içinde" : "within 2 hours"
      },
      category: "childcare",
      instantBooking: false,
      languages: ["Turkish", "English"],
      description: i18n.language === 'tr'
        ? "Bodrum tatilinde çocuklarınız güvenli ellerde olsun. Deneyimli ve sertifikalı çocuk bakım uzmanı hizmeti."
        : "Keep your children in safe hands during your Bodrum vacation. Experienced and certified childcare specialist service.",
      features: [
        i18n.language === 'tr' ? "Sertifikalı bakım uzmanı" : "Certified care specialist",
        i18n.language === 'tr' ? "Oyun aktiviteleri" : "Play activities",
        i18n.language === 'tr' ? "İlk yardım eğitimi" : "First aid training",
        i18n.language === 'tr' ? "Çoklu dil desteği" : "Multi-language support"
      ]
    }
  ];

  const filteredServices = featuredServices.filter(service => 
    (selectedCategory === "all" || service.category === selectedCategory) &&
    (searchQuery === "" || service.title.toLowerCase().includes(searchQuery.toLowerCase()) || service.location.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {i18n.language === 'tr' ? "Seyahat Hizmetleri" : "Travel Services"}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {i18n.language === 'tr' 
              ? "Seyahatinizi zenginleştiren profesyonel hizmetleri keşfedin ve rezerve edin"
              : "Discover and book professional services that enhance your travel experience"
            }
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto bg-white rounded-full p-2 flex items-center">
            <div className="flex-1 px-4">
              <Input
                placeholder={i18n.language === 'tr' ? "Hizmet veya lokasyon arayın..." : "Search services or locations..."}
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

      {/* Trust & Safety Banner */}
      <section className="py-6 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-6">
            <div className="flex items-center space-x-2">
              <Shield size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-700">
                {i18n.language === 'tr' ? "Doğrulanmış Uzmanlar" : "Verified Professionals"}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-700">
                {i18n.language === 'tr' ? "Güvenli Ödeme" : "Secure Payment"}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Star size={20} className="text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">
                {i18n.language === 'tr' ? "5 Yıldız Kalite" : "5-Star Quality"}
              </span>
            </div>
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

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">
              {i18n.language === 'tr' ? "Öne Çıkan Hizmetler" : "Featured Services"}
            </h2>
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter size={16} />
              <span>{i18n.language === 'tr' ? "Filtreler" : "Filters"}</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <Card key={service.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
                <div className="relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-3 right-3 w-8 h-8 p-0 bg-white/80 hover:bg-white rounded-full"
                  >
                    <Heart size={16} className="text-gray-600" />
                  </Button>
                  
                  {service.instantBooking && (
                    <Badge className="absolute top-3 left-3 bg-green-500 text-white">
                      {i18n.language === 'tr' ? "Anında Rezervasyon" : "Instant Booking"}
                    </Badge>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center space-x-1">
                      <Star size={14} className="fill-current text-yellow-400" />
                      <span className="text-sm font-medium">{service.rating}</span>
                      <span className="text-sm text-gray-500">({service.reviews})</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <MapPin size={12} />
                      <span className="text-sm">{service.location}</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    {service.features.slice(0, 2).map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                        <span className="text-xs text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <img
                        src={service.provider.avatar}
                        alt={service.provider.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="flex items-center space-x-1">
                        <span className="text-sm text-gray-700">{service.provider.name}</span>
                        {service.provider.verified && (
                          <CheckCircle size={12} className="text-blue-500" />
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        ${service.price}
                      </div>
                      <div className="text-xs text-gray-500">
                        {i18n.language === 'tr' ? service.priceUnit + " başına" : "per " + service.priceUnit}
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

export default ServicesPage;