"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Counter = ({ end }: { end: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2 seconds
    const incrementTime = 10;
    const totalIncrements = duration / incrementTime;
    const increment = end / totalIncrements;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <motion.span
      className="text-6xl font-extrabold text-white block mb-3"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {count.toLocaleString()}
    </motion.span>
  );
};

export default function StatsSection() {
  return (
    <section className="bg-[#001f3f] text-white py-10 md:py-[160px]">
      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10 justify-center md:text-left">
        {/* --- First Column --- */}
        <motion.div
          className="flex flex-col justify-center items-center md:items-center"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Counter end={8000} />
          <h4 className="text-2xl md:text-3xl font-bold mb-3 text-indigo-400 uppercase tracking-wide text-center md:text-center">
            Served More Than 8000+ Customers Since 2021
          </h4>
          <p className="text-gray-300 max-w-md text-sm md:text-base leading-relaxed text-center md:text-center">
            We are proudly serving since 2013, served thousands of customers till today.
          </p>
        </motion.div>

        {/* --- Second Column --- */}
        <motion.div
          className="flex flex-col justify-center items-center md:items-center"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Counter end={5000} />
          <h4 className="text-2xl md:text-3xl font-bold mb-3 text-indigo-400 uppercase tracking-wide text-center md:text-left">
            HAPPINESS DELIVERED
          </h4>
          <p className="text-gray-300 max-w-md text-sm md:text-base leading-relaxed text-center md:text-center">
            We have successfully delivered more than 700,000 pairs till now and commited to do more.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
