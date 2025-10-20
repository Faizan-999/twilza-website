"use client";

import Image from "next/image";
import React from "react";

const categories = [
  {
    id: 1,
    name: "Men Shoes",
    image:
      "/images/Men-shoes.jpg",
  },
  {
    id: 2,
    name: "Women Shoes",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    name: "Kids Shoes",
    image:
      "/images/kids-shoes.webp",
  },
  {
    id: 4,
    name: "Watches",
    image:
      "/images/Watches.jpg",
  },
];

export default function FeaturedCategories() {
  return (
    <section className="py-20 bg-gray-50">
      {/* Heading Section */}
      <div className="text-center mb-16">
        <h4 className="text-sm uppercase tracking-[6px] text-gray-500 mb-3">
          MADE THE HARD WAY
        </h4>
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          FEATURED CATEGORIES
        </h2>
        <div className="w-24 h-[3px] bg-indigo-600 mx-auto mt-5 rounded-full"></div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="relative group overflow-hidden  shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
          >
            {/* Background Image */}
            <Image
              src={cat.image}
              alt={cat.name}
              width={500}
              height={400}
              className="object-cover w-full h-64 transform group-hover:scale-110 transition-transform duration-700"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>

            {/* Category Name (animated) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-white text-2xl md:text-3xl font-semibold tracking-wide drop-shadow-lg text-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                {cat.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
