
"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  { name: "All", href: "/shop" },
  { name: "Women", href: "/women" },
  { name: "Men", href: "/men" },
  { name: "Kids", href: "/kids" },
  { name: "Footwear", href: "/footwear" },
  { name: "Accessories", href: "/accessories" },
];

export default function ProductFilter() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");

  return (
    <div className="w-full  py-3 ">

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            onClick={() => setActiveCategory(category.name)}
            className={`border px-3 py-2 text-[11px] transition-colors
        ${activeCategory === category.name
                ? "border-gray-300 bg-white text-black"
                : "border-gray-200 text-gray-500 hover:border-gray-400"
              }`}
          >
            {category.name}
          </Link>
        ))}
      </div>


      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <p className="text-[11px] text-gray-500">
          Showing 8 products
        </p>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full border border-gray-200 bg-white px-3 py-2.5 text-[11px] text-gray-800 outline-none sm:w-auto"
        >
          <option value="recommended">Sort: Recommended</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>

      </div>
    </div>
  );
}
