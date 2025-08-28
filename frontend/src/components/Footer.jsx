import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerSections = [
    {
      title: "Support",
      links: [
        "Help Center",
        "AirCover", 
        "Anti-discrimination",
        "Disability support",
        "Cancellation options",
        "Report neighborhood concern"
      ]
    },
    {
      title: "Hosting",
      links: [
        "Airbnb your home",
        "AirCover for Hosts", 
        "Hosting resources",
        "Community forum",
        "Hosting responsibly",
        "Join a free hosting class"
      ]
    },
    {
      title: "Airbnb",
      links: [
        "2025 Summer Release",
        "Newsroom",
        "Careers", 
        "Investors",
        "Gift cards",
        "Airbnb.org"
      ]
    }
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-gray-900 mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link 
                      to="#"
                      className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <span>© 2025 Airbnb Clone</span>
            <Link to="#" className="hover:text-gray-900 transition-colors">
              Terms
            </Link>
            <Link to="#" className="hover:text-gray-900 transition-colors">
              Privacy
            </Link>
            <Link to="#" className="hover:text-gray-900 transition-colors">
              Sitemap
            </Link>
          </div>
          
          <div className="flex items-center space-x-4 text-sm">
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
              <span>🌐</span>
              <span>English (US)</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
              <span>$</span>
              <span>USD</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;