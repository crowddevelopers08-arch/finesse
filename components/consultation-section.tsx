"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";

const benefits = [
  "Detailed Skin Analysis by Experts",
  "Customized Treatment Plan",
  "Understand Root Cause of Your Concerns",
  "Clear Explanation of Options",
  "No Obligations or Hidden Charges",
];

const images = [
  { src: "one.jpg", alt: "Before and After 3" },
  { src: "two.jpg", alt: "Before and After 5" },
  { src: "four.jpg", alt: "Before and After 6" },
  { src: "five.jpg", alt: "Before and After 7" },
];

const ConsultationSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Check scroll position to show/hide arrows
  const checkScrollPosition = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  // Manual scroll functions
  const scrollLeft = () => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth * 0.8;
      carouselRef.current.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
      setIsAutoScroll(false);
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth * 0.8;
      carouselRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
      setIsAutoScroll(false);
    }
  };

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.clientWidth > 768 ? 400 : 300;
      const gap = 16;
      const scrollPosition = index * (cardWidth + gap);
      
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
      setIsAutoScroll(false);
    }
  };

  // Auto-scroll functionality
  useEffect(() => {
    if (!isAutoScroll) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length;
        
        // Scroll to the next index
        if (carouselRef.current) {
          const cardWidth = carouselRef.current.clientWidth > 768 ? 400 : 300;
          const gap = 16;
          const scrollPosition = nextIndex * (cardWidth + gap);
          
          carouselRef.current.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
          });
        }
        
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoScroll]);

  // Initialize scroll position check
  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', checkScrollPosition);
      checkScrollPosition(); // Initial check
      
      return () => {
        carousel.removeEventListener('scroll', checkScrollPosition);
      };
    }
  }, []);

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        /* Hide scrollbar for Chrome, Safari and Opera */
        .carousel-container::-webkit-scrollbar {
          display: none;
        }
        
        /* Hide scrollbar for IE, Edge and Firefox */
        .carousel-container {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>
      <section className="w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-8" style={{fontFamily: "'Outfit', sans-serif" }}>
        {/* Heading */}
        <h2 className="text-center text-[#303030] max-[376px]:text-[18px] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 md:mb-6">
          What You Get in Your Consultation{" "}
          <span className="block sm:inline font-bold text-[#303030] mt-1">
            (₹199 only)
          </span>
        </h2>

        {/* Benefits grid */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-5 mb-6 md:mb-8 lg:mb-10">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center bg-[#d4a437] text-white font-semibold rounded-md px-3 py-2 sm:px-4 sm:py-2 md:px-4 md:py-3 text-sm sm:text-base md:text-lg shadow-sm w-full sm:w-auto max-w-xs sm:max-w-none"
            >
              <span className="mr-2 text-lg sm:text-xl md:text-2xl">»</span>
              <span className="text-center sm:text-left">{benefit}</span>
            </div>
          ))}
        </div>

    

        {/* Results section */}
        <h3 className="text-center text-[#303030] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 md:mb-8">
          Real People. Real Results.
        </h3>

        {/* Carousel Container with Manual Controls */}
        <div className="relative w-full max-w-7xl mx-auto">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg border border-gray-200 transition-all hover:scale-110 -ml-4 md:-ml-6"
              aria-label="Scroll left"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Carousel */}
          <div
            ref={carouselRef}
            className="carousel-container flex overflow-x-auto gap-4 sm:gap-6 md:gap-8 pb-4 snap-x snap-mandatory scroll-smooth"
            onMouseEnter={() => setIsAutoScroll(false)}
            onMouseLeave={() => setIsAutoScroll(true)}
          >
            {images.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 snap-center"
              >
                <div className="relative w-[280px] h-[350px] sm:w-[320px] sm:h-[400px] md:w-[400px] md:h-[500px] rounded-md overflow-hidden shadow-lg mx-2"
                     onClick={() => scrollToIndex(index)}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover cursor-pointer"
                    sizes="(max-width: 640px) 280px, (max-width: 768px) 320px, 400px"
                    priority={index === 0}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg border border-gray-200 transition-all hover:scale-110 -mr-4 md:-mr-6"
              aria-label="Scroll right"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center mt-6 gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-[#d4a437] scale-125" : "bg-gray-300 hover:bg-gray-400"
              }`}
              onClick={() => scrollToIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default ConsultationSection;