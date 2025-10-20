"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80",
    title: "Step Into Comfort",
    tagline: "Explore our exclusive collection of running shoes",
  },
  {
    image:
      "https://img.freepik.com/free-photo/modern-sport-composition-with-colorful-trainers_23-2148000144.jpg?t=st=1760781148~exp=1760784748~hmac=f9004b4cac421bd039763b449af240b5942165a5dcd83693ff521157b2ad7e09&w=740",
    title: "Style That Speaks",
    tagline: "Trendy sneakers for every occasion",
  },
  {
    image:
      "https://img.freepik.com/premium-photo/sports-pink-sneakers-pink-with-free-space_94046-6201.jpg?w=740",
    title: "Run Beyond Limits",
    tagline: "High-performance shoes engineered for endurance",
  },
  {
    image:
      "https://img.freepik.com/free-photo/athlete-ready-run-with-are-you-ready-message_23-2149074275.jpg?t=st=1760776447~exp=1760780047~hmac=373f08d730823414e3106e95b5df27cb5d29a446e15e343f6e38886a504decf1&w=740",
    title: "Elevate Your Game",
    tagline: "Luxury sneakers designed for comfort and class",
  },
];

export default function TopBanner() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[90vh] overflow-hidden shadow-2xl">
      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center text-white px-6">
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg"
            >
              {slides[current].title}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-2xl font-light mb-8"
            >
              {slides[current].tagline}
            </motion.p>
            <button className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
              Shop Now
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black transition"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black transition"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === index
                ? "bg-white w-8"
                : "bg-gray-400 hover:bg-gray-200"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
