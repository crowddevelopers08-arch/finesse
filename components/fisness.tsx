"use client";
import React from "react";
import Image from "next/image";

const features = [
  {
    icon: "icon2.png",
    text: "10+ Years of Dermatology Expertise",
  },
  {
    icon: "icon5.png",
    text: "Latest Skin Diagnosis Tech",
  },
  {
    icon: "icon4.png",
    text: "5-Star Rated on Google",
  },
  {
    icon: "icon3.png",
    text: "Centrally Located in Chennai",
  },
  {
    icon: "icon1.png",
    text: "Transparent, Friendly Consultations",
  },
];

const WhyFinesseSection: React.FC = () => {
  return (
    <>
       <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
    <section className="w-full bg-[#f5f3f0] py-4 px-4 sm:px-6" style={{fontFamily: "'Outfit', sans-serif" }}>
      {/* Heading */}
      <div className="mb-6 md:mb-8">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 mb-4 md:mb-6">
          Why Finesse Aesthetic?
        </h2>

        {/* Reviews */}
        <div className="flex justify-center mb-6 md:mb-8">
          <div className="bg-white rounded-xl shadow-md px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
              <Image
                src="10.jpg"
                alt="Google Review"
                width={300}
                height={200}
                className="object-contain w-full h-auto"
                sizes="(max-width: 640px) 300px, (max-width: 768px) 350px, 400px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {features.slice(0, 4).map((feature, index) => (
            <div
              key={index}
              className="flex items-center border-b border-gray-200 pb-4 md:pb-6 gap-3 sm:gap-4"
            >
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex-shrink-0">
                <Image
                  src={feature.icon}
                  alt={feature.text}
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 40px, (max-width: 768px) 48px, 56px"
                />
              </div>
              <p className="text-gray-900 text-base sm:text-lg md:text-xl font-medium">
                {feature.text}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Row - Centered */}
        <div className="flex justify-center mt-6 md:mt-8">
          <div className="flex items-center gap-3 sm:gap-4 border-gray-200 w-full sm:w-auto  max-[470px]:justify-start justify-center sm:justify-start">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex-shrink-0">
              <Image
                src={features[4].icon}
                alt={features[4].text}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 40px, (max-width: 768px) 48px, 56px"
              />
            </div>
            <p className="text-gray-900 text-base sm:text-lg md:text-xl font-medium max-[470px]:text-left text-center sm:text-left">
              {features[4].text}
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default WhyFinesseSection;