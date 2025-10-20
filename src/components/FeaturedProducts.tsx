"use client";

import Image from "next/image";
import React from "react";

const products = [
  {
    id: 1,
    title: "Cloudswift Running Shoes",
    price: "$180",
    salePrice: "$150",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Aero Knit Sneakers",
    price: "$160",
    salePrice: "$130",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Urban Street Shoes",
    price: "$140",
    salePrice: "$110",
    image:
      "/images/Men-shoes.jpg",
  },
  {
    id: 4,
    title: "Classic White Trainers",
    price: "$200",
    salePrice: "$170",
    image:
      "/images/kids-shoes.webp",
  },
  {
    id: 5,
    title: "Desert Tan Runners",
    price: "$190",
    salePrice: "$160",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
  },



  // add more products for now this method
  {
    id: 1,
    title: "Cloudswift Running Shoes",
    price: "$180",
    salePrice: "$150",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Aero Knit Sneakers",
    price: "$160",
    salePrice: "$130",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Urban Street Shoes",
    price: "$140",
    salePrice: "$110",
    image:
      "/images/Men-shoes.jpg",
  },
  {
    id: 4,
    title: "Classic White Trainers",
    price: "$200",
    salePrice: "$170",
    image:
      "/images/kids-shoes.webp",
  },
  {
    id: 5,
    title: "Desert Tan Runners",
    price: "$190",
    salePrice: "$160",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Aero Knit Sneakers",
    price: "$160",
    salePrice: "$130",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Urban Street Shoes",
    price: "$140",
    salePrice: "$110",
    image:
      "/images/Men-shoes.jpg",
  },




  // Repeat All products again below 
  {
    id: 1,
    title: "Cloudswift Running Shoes",
    price: "$180",
    salePrice: "$150",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Aero Knit Sneakers",
    price: "$160",
    salePrice: "$130",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Urban Street Shoes",
    price: "$140",
    salePrice: "$110",
    image:
      "/images/Men-shoes.jpg",
  },
  {
    id: 4,
    title: "Classic White Trainers",
    price: "$200",
    salePrice: "$170",
    image:
      "/images/kids-shoes.webp",
  },
  {
    id: 5,
    title: "Desert Tan Runners",
    price: "$190",
    salePrice: "$160",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Aero Knit Sneakers",
    price: "$160",
    salePrice: "$130",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Urban Street Shoes",
    price: "$140",
    salePrice: "$110",
    image:
      "/images/Men-shoes.jpg",
  },
  {
    id: 1,
    title: "Cloudswift Running Shoes",
    price: "$180",
    salePrice: "$150",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Aero Knit Sneakers",
    price: "$160",
    salePrice: "$130",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Urban Street Shoes",
    price: "$140",
    salePrice: "$110",
    image:
      "/images/Men-shoes.jpg",
  },
  {
    id: 4,
    title: "Classic White Trainers",
    price: "$200",
    salePrice: "$170",
    image:
      "/images/kids-shoes.webp",
  },
  {
    id: 5,
    title: "Desert Tan Runners",
    price: "$190",
    salePrice: "$160",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Aero Knit Sneakers",
    price: "$160",
    salePrice: "$130",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Urban Street Shoes",
    price: "$140",
    salePrice: "$110",
    image:
      "/images/Men-shoes.jpg",
  },
  {
    id: 4,
    title: "Classic White Trainers",
    price: "$200",
    salePrice: "$170",
    image:
      "/images/kids-shoes.webp",
  },
  {
    id: 5,
    title: "Desert Tan Runners",
    price: "$190",
    salePrice: "$160",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
  }

];

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-gray-50 flex flex-col items-center justify-center text-center">
      {/* Subheading */}
      <h4 className="text-sm font-semibold text-indigo-600 tracking-widest uppercase mb-2">
        Made The Hard Way
      </h4>

      {/* Main Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-12">
        Featured Products
      </h2>

      {/* Product Grid */}
      <div
        className="
          grid 
          grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
          gap-10 px-4 
          justify-items-center 
          items-center
        "
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-lg rounded-2xl overflow-hidden w-full max-w-xs transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="relative w-full h-64">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover"
              />
            </div>
            <div className="p-6 flex flex-col items-center justify-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {product.title}
              </h3>

              {/* Price Section */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl font-bold text-indigo-600">
                  {product.salePrice}
                </span>
                <span className="text-sm line-through text-gray-500">
                  {product.price}
                </span>
              </div>

              {/* Button */}
              <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-sm font-medium shadow-md transition">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
