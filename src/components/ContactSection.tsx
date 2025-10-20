"use client";

import React from "react";
import { MapPin, Mail, Phone, MessageCircle, Truck, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="bg-[#242424] w-full py-16 md:py-24 flex justify-center items-center">
      <div className="max-w-7x2 w-full px-15 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Column - Google Map */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-lg"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3629.670877071814!2d55.26944147507407!3d25.204849277706988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f434e0ab3e3cd%3A0x13e4e3a6dd31d25a!2sJumeirah%20Beach%20Rd%2C%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
            width="100%"
            height="100%"
            allowFullScreen
            loading="lazy"
            className="border-0"
          ></iframe>
        </motion.div>

        {/* Right Column - Contact Info + Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center text-center md:text-left"
        >
          {/* Top Info Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
            {/* Left Info */}
            <div className="space-y-3 text-[#fff]">
              <h2 className="text-xl font-semibold flex items-center gap-2 text-[#fff]">
                CONTACT US
              </h2>
              <p className="flex items-center gap-2">
                <Phone className="text-[#fff] w-5 h-5" /> WhatsApp: +971 55 793 6034
              </p>
              <p className="flex items-center gap-2">
                <Phone className="text-[#fff] w-5 h-5" /> WhatsApp 2: +971 55 694 7269
              </p>
              <p className="flex items-center gap-2">
                <Mail className="text-[#fff] w-5 h-5" /> support@twilza.com
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="text-[#fff] w-5 h-5" /> Jumeirah Beach Road, Jumeirah 1 Dubai, UAE.
              </p>
            </div>

            {/* Right Info */}
            <div className="space-y-3 text-[#fff]">
              <h5 className="text-xl font-semibold flex items-center gap-2 text-[#fff]">
                Support Forum
              </h5>
              {/* <Clock className="text-[#fff] w-5 h-5" /> <p>For over 24h support</p> */}
              <div className="flex items-center gap-2">
                <Truck className="text-[#fff] w-5 h-5" /> Free standard shipping
              </div>
              <p>on all orders across UAE</p>
            </div>
          </div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white shadow-lg rounded-lg p-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <textarea
              rows={4}
              placeholder="Your Message"
              className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            ></textarea>
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 w-full sm:w-auto"
            >
              Send Message
            </button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
