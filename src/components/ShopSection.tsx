"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

export default function ShopSection() {
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    "All Accessories",
    "Alaia",
    "Crocs",
    "New Arrival",
    "Brands",
    "Men",
    "Women",
    "Unisex",
  ];

  const filters = {
    Brand: ["Nike", "Adidas", "On Cloud", "Crocs", "New Balance"],
    Size: ["36", "37", "38", "39", "40", "41", "42", "43"],
    Color: ["Black", "White", "Blue", "Grey", "Red", "Green"],
    Price: ["Under $100", "$100 - $150", "$150 - $200", "Above $200"],
  };

  const products = [
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
    {
      id: 1,
      image: "/images/kids-shoes.webp",
      title: "On Cloud X 3 Shift",
      price: "$150",
      salePrice: "$129",
    },
    {
      id: 2,
      image: "/images/Men-shoes.jpg",
      title: "On Cloudnova Form",
      price: "$140",
      salePrice: "$120",
    },
    {
      id: 3,
      image: "/images/Women-shoes.jpg",
      title: "On Cloudrunner Waterproof",
      price: "$160",
      salePrice: "$139",
    },
    {
      id: 4,
      image: "/images/kids-shoes.webp",
      title: "On Cloud 5 Push",
      price: "$155",
      salePrice: "$135",
    },
  ];

  return (
    <section className="w-full flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Black Header Bar for Categories */}
      <div className="w-full bg-black text-white py-4">
        <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base font-medium uppercase">
          {categories.map((cat) => (
            <motion.span
              key={cat}
              whileHover={{ scale: 1.1, color: "#FFD700" }}
              transition={{ type: "spring", stiffness: 300 }}
              className="cursor-pointer hover:text-yellow-400"
            >
              {cat}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Banner Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative mt-10 mb-5"
      >
        <Image
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80" // replace with your banner image
          alt="QC On Cloud Shoes"
          width={1200}
          height={500}
          className="h-[400px] object-cover rounded-xl shadow-lg"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-xl">
          <h2 className="text-white text-4xl md:text-5xl font-extrabold tracking-wide drop-shadow-lg">
            QC ON CLOUD COLLECTION
          </h2>
        </div>
      </motion.div>

      {/* Filter Button Section */}
      <div className="w-[1220px] px-4 md:px-1 flex justify-end mb-2 relative">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 bg-black text-white px-3 py-0 rounded-full uppercase tracking-wide font-semibold hover:bg-gray-900 transition-all shadow-md"
        >
          {showFilters ? (
            <>
              <X className="w-4 h-4" /> Close
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" /> Filter
            </>
          )}
        </motion.button>

        {/* Filter Dropdown Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              key="filter-panel"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute top-8 right-8 bg-white shadow-2xl rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border border-gray-200 z-50 w-[90%] md:w-[100%] max-w-6xl"
            >
              {Object.entries(filters).map(([title, options]) => (
                <div key={title} className="text-left">
                  <h4 className="font-semibold text-gray-800 mb-3 text-lg">
                    {title}
                  </h4>
                  <ul className="space-y-2">
                    {options.map((opt) => (
                      <li
                        key={opt}
                        className="cursor-pointer text-gray-600 hover:text-black hover:translate-x-1 transition-all"
                      >
                        {opt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Product Grid with Animated Push Down */}
      <motion.div
        layout
        animate={{
          y: showFilters ? 200 : 0, // 👈 Push down when filter open
        }}
        transition={{
          type: "spring",
          stiffness: 70,
          damping: 12,
        }}
        className="w-full px-6 md:px-20 pb-16 flex justify-center"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-7xl">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="bg-white shadow-md rounded-xl p-5 flex flex-col items-center justify-center hover:shadow-2xl transition-shadow"
            >
              <Image
                src={product.image}
                alt={product.title}
                width={300}
                height={300}
                className="rounded-lg object-cover mb-4"
              />
              <h3 className="text-lg font-semibold mb-1">{product.title}</h3>
              <div className="flex gap-2 mb-3 text-gray-700">
                <span className="line-through text-gray-400">{product.price}</span>
                <span className="text-red-500 font-bold">{product.salePrice}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="px-5 py-2 bg-black text-white rounded-full text-sm uppercase tracking-wide hover:bg-gray-800"
              >
                Buy Now
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
















// below is version tow



// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronDown, X } from "lucide-react";

// export default function ShopSection() {
//   const [showFilters, setShowFilters] = useState(false);

//   const categories = [
//     "All Accessories",
//     "Alaia",
//     "Crocs",
//     "New Arrival",
//     "Brands",
//     "Men",
//     "Women",
//     "Unisex",
//   ];

//   const filters = {
//     SORT_BY: ["Nike", "Adidas", "On Cloud", "Crocs", "New Balance"],
//     FILTER_BY_SIZE: ["36", "37", "38", "39", "40", "41", "42", "43"],
//     SORT_BY_Color: ["Black", "White", "Blue", "Grey", "Red", "Green"],
//     PRICE_FILTER: ["Under $100", "$100 - $150", "$150 - $200", "Above $200"],
//   };

//   const products = [
//     {
//       id: 1,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud X 3 Shift",
//       price: "$150",
//       salePrice: "$129",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 1,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud X 3 Shift",
//       price: "$150",
//       salePrice: "$129",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 1,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud X 3 Shift",
//       price: "$150",
//       salePrice: "$129",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     }
//   ];

//   return (
//     <section className="w-full flex flex-col items-center justify-center text-center">
//       {/* Black Header Bar for Categories */}
//       <div className="w-full bg-black text-white py-4">
//         <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base font-medium uppercase">
//           {categories.map((cat) => (
//             <motion.span
//               key={cat}
//               whileHover={{ scale: 1.1, color: "#FFD700" }}
//               transition={{ type: "spring", stiffness: 300 }}
//               className="cursor-pointer hover:text-yellow-400"
//             >
//               {cat}
//             </motion.span>
//           ))}
//         </div>
//       </div>

//       {/* Banner Section */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.95 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 1 }}
//         className="relative my-7"
//       >
//         <Image
//           src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80" // replace with your banner image
//           alt="QC On Cloud Shoes"
//           width={1200}
//           height={500}
//           className="h-[400px] object-cover shadow-lg"
//         />
//         <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
//           <h2 className="text-white text-4xl md:text-5xl font-extrabold tracking-wide drop-shadow-lg">
//             QC ON CLOUD COLLECTION
//           </h2>
//         </div>
//       </motion.div>

//       {/* Filter Button Section */}
//       <div className="w-[1200px]  px-8 md:px-0 items-center justify-end flex mb-3 relative">
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.98 }}
//           onClick={() => setShowFilters(!showFilters)}
//           className="flex items-center gap-2 bg-black text-white px-3 py-1 rounded-full uppercase tracking-wide font-semibold hover:bg-gray-900 transition-all shadow-md"
//         >
//           {showFilters ? (
//             <>
//               <X className="w-4 h-4" /> Close
//             </>
//           ) : (
//             <>
//               <ChevronDown className="w-4 h-4" /> Filter
//             </>
//           )}
//         </motion.button>

//         {/* Filter Dropdown Panel */}
//         <AnimatePresence>
//           {showFilters && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.3 }}
//               className="absolute top-14 right-8 bg-white shadow-2xl rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border border-gray-200 z-50 w-[90%] md:w-[100%] max-w-6xl"
//             >
//               {Object.entries(filters).map(([title, options]) => (
//                 <div key={title} className="text-left">
//                   <h4 className="font-semibold text-gray-800 mb-3 text-lg">
//                     {title}
//                   </h4>
//                   <ul className="space-y-2">
//                     {options.map((opt) => (
//                       <li
//                         key={opt}
//                         className="cursor-pointer text-gray-600 hover:text-black hover:translate-x-1 transition-all"
//                       >
//                         {opt}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               ))}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Product Grid */}
//       <div className="w-full px-6 md:px-20 pb-16 flex justify-center">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 max-w-7xl">
//           {products.map((product) => (
//             <motion.div
//               key={product.id}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.7 }}
//               className="bg-white shadow-md rounded-xl p-5 flex flex-col items-center justify-center hover:shadow-2xl transition-shadow"
//             >
//               <Image
//                 src={product.image}
//                 alt={product.title}
//                 width={300}
//                 height={300}
//                 className="rounded-lg object-cover mb-4"
//               />
//               <h3 className="text-lg font-semibold mb-1">{product.title}</h3>
//               <div className="flex gap-2 mb-3 text-gray-700">
//                 <span className="line-through text-gray-400">{product.price}</span>
//                 <span className="text-red-500 font-bold">{product.salePrice}</span>
//               </div>
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ type: "spring", stiffness: 300 }}
//                 className="px-5 py-2 bg-black text-white rounded-full text-sm uppercase tracking-wide hover:bg-gray-800"
//               >
//                 Buy Now
//               </motion.button>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }







// below is version one 


// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";

// export default function ShopSection() {
//   const categories = [
//     "All Accessories",
//     "Alaia",
//     "Crocs",
//     "New Arrival",
//     "Brands",
//     "Men",
//     "Women",
//     "Unisex",
//   ];

//   const products = [
//     {
//       id: 1,
//       image: "/images/kids-shoes.webp",
//       title: "On Cloud X 3 Shift",
//       price: "$150",
//       salePrice: "$129",
//     },
//     {
//       id: 2,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloudnova Form",
//       price: "$140",
//       salePrice: "$120",
//     },
//     {
//       id: 3,
//       image: "/images/Women-shoes.jpg",
//       title: "On Cloudrunner Waterproof",
//       price: "$160",
//       salePrice: "$139",
//     },
//     {
//       id: 4,
//       image: "/images/Men-shoes.jpg",
//       title: "On Cloud 5 Push",
//       price: "$155",
//       salePrice: "$135",
//     },
//   ];

//   return (
//     <section className="w-full flex flex-col items-center justify-center text-center">
//       {/* Black Header Bar for Categories */}
//       <div className="w-full bg-black text-white py-4">
//         <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base font-medium uppercase">
//           {categories.map((cat) => (
//             <motion.span
//               key={cat}
//               whileHover={{ scale: 1.1, color: "#FFD700" }}
//               transition={{ type: "spring", stiffness: 300 }}
//               className="cursor-pointer hover:text-yellow-400"
//             >
//               {cat}
//             </motion.span>
//           ))}
//         </div>
//       </div>

//       {/* Banner Section */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.95 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 1 }}
//         className="relative my-10"
//       >
//         <Image
//           src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80" // ← Replace with your banner image
//           alt="QC On Cloud Shoes"
//           width={1200}
//           height={500}
//           className=" h-[400px] object-cover shadow-lg"
//         />
//         <div className="absolute inset-0 bg-black/40 flex items-center justify-center ">
//           <h2 className="text-white text-4xl md:text-5xl font-extrabold tracking-wide drop-shadow-lg">
//             QC ON CLOUD COLLECTION
//           </h2>
//         </div>
//       </motion.div>

//       {/* Product Grid */}
//       <div className="w-full px-6 md:px-20 pb-16 flex justify-center">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl">
//           {products.map((product) => (
//             <motion.div
//               key={product.id}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.7 }}
//               className="bg-white shadow-md rounded-xl p-5 flex flex-col items-center justify-center hover:shadow-2xl transition-shadow"
//             >
//               <Image
//                 src={product.image}
//                 alt={product.title}
//                 width={300}
//                 height={300}
//                 className="rounded-lg object-cover mb-4"
//               />
//               <h3 className="text-lg font-semibold mb-1">{product.title}</h3>
//               <div className="flex gap-2 mb-3 text-gray-700">
//                 <span className="line-through text-gray-400">{product.price}</span>
//                 <span className="text-red-500 font-bold">{product.salePrice}</span>
//               </div>
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ type: "spring", stiffness: 300 }}
//                 className="px-5 py-2 bg-black text-white rounded-full text-sm uppercase tracking-wide hover:bg-gray-800"
//               >
//                 Buy Now
//               </motion.button>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
