"use client";

import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const brandLogos = [
  "/images/Untitled-design-4.png",
  "/images/Untitled-design-6-1.png",
  "/images/Untitled-design-8.png",
  "/images/Untitled-design-9.png",
  "/images/Untitled-design-4.png",
  "/images/Untitled-design-6-1.png",
  "/images/Untitled-design-8.png",
  "/images/Untitled-design-9.png",
];

export default function OurPartners() {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 5,
    slidesToScroll: 1,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <section className="bg-[#e4e4e4] py-10 px-6 md:px-12 flex flex-col md:flex-row items-center justify-center gap-8">
      {/* Left Column */}
      <div className="md:w-[20%] text-center md:text-left">
        <h4 className="text-2xl md:text-3xl font-bold text-[#001f3f] uppercase tracking-wide">
          Our Partners |
        </h4>
      </div>

      {/* Right Column */}
      <div className="md:w-[80%] w-full ">
        <Slider {...settings}>
          {brandLogos.map((logo, index) => (
            <div
              key={index}
              className="flex justify-center items-center px-3"
            >
              <div className="bg-white rounded-lg shadow-sm p-4 flex justify-center items-center hover:shadow-md transition-all duration-300">
                <Image
                  src={logo}
                  alt={`brand-${index}`}
                  width={80}
                  height={60}
                  className="object-contain max-h-[60px] grayscale hover:grayscale-0 transition-all duration-3  00"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
