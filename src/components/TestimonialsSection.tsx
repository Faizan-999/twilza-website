"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ---- Testimonials Data ----
const testimonials = [
  {
    id: 1,
    name: "David Johnson",
    review:
      "The quality of these shoes is outstanding! Super comfortable and stylish. Definitely worth every penny.",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=300&q=80",
  },
  {
    id: 2,
    name: "Sophia Brown",
    review:
      "I love the design and comfort. I wear them daily, and they still look brand new after months!",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=300&q=80",
  },
  {
    id: 3,
    name: "Michael Lee",
    review:
      "These shoes have changed my running experience completely. Lightweight, durable, and classy.",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=300&q=80",
  },
];

// ---- Shoe Grid Data ----
const shoeImages = [
  "/images/Men-shoes.jpg",
  "/images/kids-shoes.webp",
  "/images/Women-shoes.jpg",
  "/images/deadpool-shoes.jpg",
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
  "/images/Men-shoes.jpg",
];

// ---- Shuffle Utility ----
const shuffle = (array: string[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// ---- ShuffleGrid Component ----
const ShuffleGrid = () => {
  const [images, setImages] = useState(shuffle(shoeImages));
  const timeoutRef = useRef<any>(null);

  useEffect(() => {
    const shuffleImages = () => {
      setImages(shuffle(shoeImages));
      timeoutRef.current = setTimeout(shuffleImages, 3000);
    };
    shuffleImages();
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div className="grid grid-cols-3 gap-1 place-items-center">
      {images.map((src, index) => (
        <motion.div
          key={index}
          layout
          transition={{ duration: 1.2, type: "spring" }}
          className="w-[150px] h-[150px] rounded-lg overflow-hidden shadow-md"
        >
          <Image
            src={src}
            alt={`shoe-${index}`}
            width={150}
            height={150}
            className="object-cover w-full h-full"
          />
        </motion.div>
      ))}
    </div>
  );
};

// ---- Testimonials Section ----
export default function TestimonialsSection() {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <section className="bg-white py-[90px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center justify-center">
      {/* Left Column */}
      <div className="flex flex-col items-center text-center">
        <h4 className="text-gray-800 text-lg font-semibold tracking-wide mb-3 uppercase">
          WHAT THEY SAY ABOUT US
        </h4>
        <div className="w-20 h-1 bg-[#001f3f] mb-6 rounded-full"></div>

        <div className="w-full max-w-md">
          <Slider {...settings}>
            {testimonials.map((item) => (
              <div key={item.id} className="flex flex-col items-center px-6">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={70}
                  height={70}
                  className="rounded-full mb-4 object-cover justify-center items-center border-2 border-[#001f3f]"
                />
                <h5 className="text-lg font-bold text-[#001f3f] mb-2">
                  {item.name}
                </h5>
                <p className="text-gray-600 text-sm italic leading-relaxed">
                  "{item.review}"
                </p>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* Right Column */}
      <div className="flex justify-center items-center">
        <ShuffleGrid />
      </div>
    </section>
  );
}
