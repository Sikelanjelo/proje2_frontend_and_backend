import React, { useState } from "react";
import { Button } from "./ui/button";
import { categories } from "../data/mockData";

const CategoryTabs = () => {
  const [activeCategory, setActiveCategory] = useState("popular");

  return (
    <div className="flex items-center space-x-6 overflow-x-auto pb-4">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={activeCategory === category.id ? "default" : "ghost"}
          onClick={() => setActiveCategory(category.id)}
          className={`flex items-center space-x-2 whitespace-nowrap transition-all duration-200 ${
            activeCategory === category.id 
              ? "bg-gray-900 text-white hover:bg-gray-800" 
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          <span className="text-lg">{category.icon}</span>
          <span className="font-medium">{category.name}</span>
        </Button>
      ))}
    </div>
  );
};

export default CategoryTabs;