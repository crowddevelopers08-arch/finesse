"use client";
import React from 'react';
import { Phone } from 'lucide-react';

export default function Header() {
  return (
    <>
      {/* Google Analytics Script */}
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-DKD2QJZLYX"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DKD2QJZLYX');
          `,
        }}
      />
      
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      
      <header className="w-full flex flex-col sm:flex-row items-center justify-between px-4 md:px-12 py-4 bg-white shadow-sm gap-4 sm:gap-0" style={{fontFamily: "'Outfit', sans-serif" }}>
        {/* Left Logo - Always on top on mobile, left on larger screens */}
        <div className="flex-shrink-0 order-1 sm:order-1">
          <img 
            className="w-[300px] h-[60px] object-contain md:w-[400px] md:h-[65px] lg:w-[400px] lg:h-[70px] max-[768px]:w-[250px] max-[768px]:h-[55px] max-[480px]:w-[300px] max-[480px]:h-[45px]" 
            src="logofines.svg" 
            alt="logo" 
          />
        </div>

        {/* Right Contact Button - Below logo on mobile, right on larger screens */}
        <div className="relative order-2 sm:order-2">
          <a
            href="tel:+91 7305078046"
            className="relative flex max-[321px]:py-[5px] items-center space-x-2 bg-black text-white px-4 md:px-6 py-2 md:py-3 rounded-full overflow-hidden group transition-all duration-300 hover:bg-gray-900 hover:shadow-lg hover:scale-105"
          >
            {/* Animated background effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Button content */}
            <div className="relative z-10 flex items-center space-x-2">
              <div className="p-1 rounded-full bg-gray-800 group-hover:bg-gray-700 transition-colors duration-300">
                <Phone size={18} className="text-white" />
              </div>
              <span className="text-sm md:text-base tracking-wide font-medium">+91 7305078046</span>
            </div>
            
            {/* Shine effect on hover */}
            <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
          </a>
        </div>
      </header>
    </>
  );
}