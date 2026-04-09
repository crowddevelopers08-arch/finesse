"use client"
import React from "react";
import { Calendar } from "lucide-react";

export default function SkinCarePromo() {
  return (
    <section
      className="relative w-full flex bg-gradient-to-r from-[#c5a354] via-[#d4a437] to-[#f3e3c1] flex-col items-center text-center py-4 px-4 sm:px-6 bg-cover bg-center"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      
      <div className="w-full max-w-6xl flex flex-col items-center py-4 md:py-8 rounded-lg">
        {/* Title */}
        <h2 className="text-3xl xs:text-4xl max-[470px]:text-[22px] sm:text-5xl md:text-6xl font-semibold text-[#303030] mb-2 md:mb-4 px-2">
          Your Skin Deserves Expert Care{" "}
          <span className="block font-bold mt-2">
            – At Just <span className="text-[#303030]">₹199!</span>
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-black mb-6 md:mb-8 max-w-4xl px-4">
          Get a personalized skin consultation from certified dermatologists at{" "}
          <span className="font-bold block sm:inline">Finesse Aesthetic, Chennai</span> – now at
          <span className="font-bold"> 60% OFF.</span> Limited time only.
        </p>

        {/* Video Section - Using MOV file */}
        <div className="w-full max-w-2xl aspect-video mb-6 md:mb-8 shadow-lg px-4">
          <video
            className="w-full h-full rounded-md"
            controls
            playsInline
            preload="metadata"
            title="Finesse Aesthetic Promo Video"
            aria-label="Video player showing Finesse Aesthetic services"
          >
            {/* Using MOV file directly */}
            <source src="/FINNESSEYT2.mov" type="video/quicktime" />
            
            {/* Optional: Add MP4 fallback for better compatibility */}
            <source src="/FINNESSEYT2.mov" type="video/mp4" />
            
            <p>
              Your browser doesn't support HTML video. Here is a
              <a href="/FINNESSEYT2.mov">link to the video</a> instead.
            </p>
          </video>
        </div>

        {/* Button - unchanged */}
        <div className="relative mb-2">
          <a
            href="#form"
            className="relative flex items-center justify-center space-x-2 bg-black text-white px-4 py-3 sm:px-5 sm:py-3 md:px-6 md:py-3 rounded-full overflow-hidden group transition-all duration-300 hover:bg-gray-900 hover:shadow-lg hover:scale-105 w-full max-w-xs sm:max-w-sm mx-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10 flex items-center space-x-2">
              <div className="p-1 rounded-full bg-gray-800 group-hover:bg-gray-700 transition-colors duration-300">
                <Calendar size={18} className="text-white" />
              </div>
              <span className="text-sm sm:text-base md:text-lg tracking-wide font-medium">
                Book My Consultation for ₹199
              </span>
            </div>
            <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
          </a>
          <p className="text-sm sm:text-base font-medium py-2 text-black">
            Hurry! Limited Slots Per Day
          </p>
        </div>
      </div>
    </section>
  );
}