"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutUsSection() {
  return (
    <section className="py-15 px-5 flex flex-col md:flex-row items-center justify-center bg-white text-gray-800">
      {/* Left Column - Full Width Image */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="w-full md:w-1/2"
      >
        <Image
          src="/images/About-Us.jpg" // <-- Replace with your local image path
          alt="Shoes Collection"
          width={800}
          height={600}
          className="w-full h-auto rounded-xl shadow-lg object-cover"
        />
      </motion.div>

      {/* Right Column - Content */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="w-full md:w-1/2 flex flex-col items-center justify-center text-center p-5"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Step into Style: Explore Premium Shoe Brands at Our Online Store!
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
          Welcome to our shoe emporium! Discover the perfect blend of comfort,
          performance, and style with our curated collection of top-tier
          footwear brands like <strong>New Balance, Nike, Adidas</strong>, and
          more. Elevate your every step and make a statement with our diverse
          range of shoes designed to fit your lifestyle. Whether you’re hitting
          the track, the gym, or the streets, we’ve got you covered with quality
          and flair. <br /> <br />
          <strong>Shop now and step up your shoe game!</strong>
        </p>
      </motion.div>
    </section>
  );
}
