"use client";
import React from "react";
import Image from "next/image";

const AboutSection: React.FC = () => {
  return (
    <>
       <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
    <section className="w-full px-4 sm:px-6 md:px-8 py-8 md:py-12 text-center" style={{fontFamily: "'Outfit', sans-serif" }}>
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-[#303030] mb-4 md:mb-6">
        About Finesse Aesthetic
      </h2>

      {/* Paragraph */}
      <p className="text-base sm:text-lg md:text-xl text-black leading-relaxed max-w-4xl mx-auto mb-6 md:mb-10 px-2 sm:px-4">
        At Finesse, we believe skincare should be science-backed, not guesswork.
        Our mission is to help you achieve radiant, healthy skin—without invasive
        procedures. With world-class dermatology-grade technology and tailored
        treatment plans, we help you tackle everything from early signs of aging
        to stubborn acne scars. Whether you're prepping for a big event or
        investing in long-term skin health, we're here to guide your glow journey.
      </p>

      {/* Featured Line */}
      <div className="flex items-center justify-center space-x-4 mb-6 md:mb-8">
        <div className="w-16 sm:w-24 md:w-32 border-t-2 border-gray-400"></div>
        <span className="text-[#303030] text-lg sm:text-xl md:text-2xl font-medium whitespace-nowrap">
          Featured In
        </span>
        <div className="w-16 sm:w-24 md:w-32 border-t-2 border-gray-400"></div>
      </div>

      {/* Logos */}
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 lg:gap-12 px-2">
        <div className="relative w-28 h-12 sm:w-32 sm:h-14 md:w-40 md:h-16">
          <Image
            src="add1.jpg"
            alt="Times of India"
            fill
            className="object-contain"
          />
        </div>
        <div className="relative w-24 h-10 sm:w-28 sm:h-12 md:w-36 md:h-14">
          <Image
            src="add2.jpg"
            alt="News18"
            fill
            className="object-contain"
          />
        </div>
         <div className="relative w-24 h-10 sm:w-28 sm:h-12 md:w-36 md:h-14">
          <Image
            src="indiatoday.png"
            alt="News18"
            fill
            className="object-contain"
          />
        </div>
         <div className="relative w-24 h-10 sm:w-28 sm:h-12 md:w-36 md:h-14">
          <Image
            src="timesnow.jpg"
            alt="News18"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </section>
    </>
  );
};

export default AboutSection;