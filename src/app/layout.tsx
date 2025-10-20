import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ShoppingBag, Search, Menu, Heart } from "lucide-react";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Faizan Ali | eCommerce Store",
  description: "A modern online shopping experience built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-4 md:py-5">
            <div className="flex justify-between items-center h-16">
              {/* Left: Logo */}
              <div className="flex items-center space-x-2">
                {/* <ShoppingBag className="w-6 h-6 text-indigo-600" />  */}
                <Image
                  src="/images/twilza.png"
                  width={145}
                  height={120}
                  alt="Picture of the author"
                />
                {/* <span className="font-bold text-lg">FaizanStore</span> */}
                
              </div>

              {/* Middle: Navigation */}
              <nav className="hidden md:flex space-x-8 text-sm font-medium">
                <a href="/" className="hover:text-indigo-600 transition-colors">Home</a>
                <a href="/shop" className="hover:text-indigo-600 transition-colors">Shop</a>
                <a href="/about" className="hover:text-indigo-600 transition-colors">New Arrival</a>
                <a href="/contact" className="hover:text-indigo-600 transition-colors">Brands</a>
                <a href="/contact" className="hover:text-indigo-600 transition-colors">Watches</a>
                <a href="/contact" className="hover:text-indigo-600 transition-colors">Men</a>
                <a href="/contact" className="hover:text-indigo-600 transition-colors">Women</a>
                <a href="/contact" className="hover:text-indigo-600 transition-colors">About Us</a>
                <a href="/contact" className="hover:text-indigo-600 transition-colors">Conract Us</a>
              </nav>

              {/* Right: Search & Cart */}
              <div className="flex items-center space-x-4">
                <div className="relative hidden sm:block">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="pl-10 pr-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                </div>
                <button className="relative">
                  {/* <Heart className="w-4 h-4 text-gray-700 hover:text-indigo-600 transition"/> */}
                  <ShoppingBag className="w-6 h-6 text-gray-700 hover:text-indigo-600 transition" />
                  <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    2
                  </span>
                </button>
                <button className="md:hidden">
                  <Menu className="w-6 h-6 text-gray-700" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7x2 sm:px-6 lg:px-0 py-0">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-[#000] text-gray-300 mt-10">
          <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <Image
                  src="/images/footer-logo.png"
                  width={145}
                  height={120}
                  alt="Picture of the author"
                />
              <p className="text-sm">
                Welcome to Twilza – your ultimate shoe destination! Explore top-tier brands like New Balance, Nike, Adidas, and more. Elevate your style with our curated collection, designed to fit your lifestyle.
              </p>
              <button className="relative">
                {/* adding social icons here */}
              </button>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">useful Links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/shop" className="hover:text-indigo-400">Terms And Conditions</a></li>
                <li><a href="/about" className="hover:text-indigo-400">Privacy Policy</a></li>
                <li><a href="/contact" className="hover:text-indigo-400">My account</a></li>
                <li><a href="/faq" className="hover:text-indigo-400">Contact Us</a></li>
                <li><a href="/faq" className="hover:text-indigo-400">Solomon Shoes</a></li>
              </ul>
            </div>
            {/* add new col here below */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Information</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/shop" className="hover:text-indigo-400">Home</a></li>
                <li><a href="/about" className="hover:text-indigo-400">My account</a></li>
                <li><a href="/contact" className="hover:text-indigo-400">Shop</a></li>
                <li><a href="/faq" className="hover:text-indigo-400">cart</a></li>
                <li><a href="/faq" className="hover:text-indigo-400">Wishlist</a></li>
              </ul>
            </div>
            {/* new col end here */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
              <p>
                Address : Jumeirah Lakes Tower Block C Office #709<br></br>
                WhatsApp: +971 55 694 7269<br></br>
                Email:   support@twilza.com<br></br>
                <br></br>
              </p>
              <p className="text-sm mb-3">
                Subscribe to get special offers, free giveaways, and updates.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-l-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button className="bg-indigo-600 px-4 py-2 rounded-r-md hover:bg-indigo-700 text-white text-sm">
                  Subscribe
                </button>
              </div>
              <div className="py-5">
                <Image
                  src="/images/CASH-ON-DELIVERY.png"
                  width={255}
                  height={140}
                  alt="Picture of the author"
                />
              </div>
              
            </div>
          </div>

          <div className="text-center text-sm border-t border-gray-700 py-4">
            © {new Date().getFullYear()} © 2025 Twilza. All rights reserved
          </div>
        </footer>
      </body>
    </html>
  );
}
