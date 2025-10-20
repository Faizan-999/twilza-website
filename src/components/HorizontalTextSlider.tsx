"use client";

import React from "react";
import { motion } from "framer-motion";

export default function HorizontalTextSlider() {
  return (
    <section className="relative w-full overflow-hidden bg-black py-8 flex items-center">
      <motion.div
        className="flex whitespace-nowrap text-white text-5xl md:text-7xl font-extrabold uppercase tracking-widest"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          duration: 55,
          ease: "linear",
        }}
      >
        <span className="mx-10">First Check Then Pay -</span>
        <span className="mx-10">First Check Then Pay -</span>
        <span className="mx-10">First Check Then Pay -</span>
        <span className="mx-10">First Check Then Pay -</span>
      </motion.div>
      
    </section>
    
  );
}
