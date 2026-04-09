"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

interface Expert {
  name: string;
  image: string;
  education: string;
  experience: string;
}

const experts: Expert[] = [
  { 
    name: "Dr. Ashna A", 
    image: "doc1.jpg", 
    education: "Consultant Dermatologist & Aesthetic Physician MBBS, MD(DVL), FAM (IGBAMS)",
    experience: "8 years of experience"
  },
  { 
    name: "Dr. Bansari Davda", 
    image: "doc2.jpg", 
    education: "Consultant Dermatologist & Aesthetic Physician MBBS, DDVL, IFAAM(Germany) International Fellowship in Aesthetic and Anti-Aging Medicine",
    experience: "6 years of experience"
  },
  { 
    name: "Dr. Noorul Marliya", 
    image: "doc3.jpg", 
    education: "Aesthetic Physician MBBS (Fellowship in Aesthetic Medicine)",
    experience: "8 years of experience"
  },
  { 
    name: "Dr. Bharathi R", 
    image: "bharathi.png", 
    education: "MBBS, MS - General Surgery, MCh - Plastic & Reconstructive Surgery Plastic Surgeon, Hair Transplant Surgeon, Burn Surgeon, Plastic Reconstruction Surgeon, Cosmetologist",
    experience: "7 years of experience"
  },
  { 
    name: "Dr. Deepak Rajadurai", 
    image: "deepak.png", 
    education: "Consultant Facial Plastic & Cosmetic Surgeon Facial Plastic & Cosmetic Surgeon, MS(ENT), FFPS, FCAM, MBA Consultant ENT, Head-Neck",
    experience: "8 years of experience"
  },
  { 
    name: "Dr. Ashiq M", 
    image: "ashiq.png", 
    education: "Consultant Dermatologist M.B.B.S., M.D. Dermatology Venerology & Leprosy, Fellowship in Aesthetic Medicine, Germany",
    experience: "10 years of experience"
  },
  { 
    name: "Dr. Gautam Dilip Mehta", 
    image: "gautam.png", 
    education: "MBBS, MD - Anaesthesiology Anesthesiologist, Pain Management Specialist, General Practitioner",
    experience: "8 years of experience"
  },
];

export default function ExpertsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
      
      // Update current index for dots
      const cardWidth = 320; // Approximate card width including gap
      const newIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(newIndex);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + 
        (direction === 'left' ? -scrollAmount : scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  const scrollToIndex = (index: number) => {
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.clientWidth > 768 ? 320 : 280;
      const gap = 24;
      const scrollPosition = index * (cardWidth + gap);
      
      scrollContainerRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollButtons);
      checkScrollButtons();
      
      // Auto-scroll functionality
      let autoScrollInterval: NodeJS.Timeout;
      if (autoScroll) {
        autoScrollInterval = setInterval(() => {
          if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
            container.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            container.scrollBy({ left: container.clientWidth * 0.8, behavior: 'smooth' });
          }
        }, 4000);
      }

      return () => {
        container.removeEventListener('scroll', checkScrollButtons);
        if (autoScrollInterval) clearInterval(autoScrollInterval);
      };
    }
  }, [autoScroll]);

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        
        /* Hide scrollbar for Chrome, Safari and Opera */
        .scroll-container::-webkit-scrollbar {
          display: none;
        }
        
        /* Hide scrollbar for IE, Edge and Firefox */
        .scroll-container {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>
      
      <section className="w-full py-4 sm:py-6 md:py-8 lg:py-12 flex flex-col items-center px-3 sm:px-4 md:px-6 lg:px-8 relative" style={{fontFamily: "'Outfit', sans-serif" }}>
        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-[#303030] mb-4 sm:mb-6 md:mb-8 lg:mb-12 text-center px-2">
          Meet Our Experts
        </h2>
        {/* Scroll Container with Arrows */}
        <div className="relative w-full max-w-7xl">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 sm:p-3 shadow-lg border border-gray-200 transition-all hover:scale-110 -ml-2 sm:-ml-3 md:-ml-4"
              aria-label="Scroll left"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="scroll-container flex overflow-x-auto gap-4 sm:gap-5 md:gap-6 pb-4 sm:pb-5 md:pb-6 snap-x snap-mandatory scroll-smooth px-2 sm:px-4"
            onMouseEnter={() => setAutoScroll(false)}
            onMouseLeave={() => setAutoScroll(true)}
          >
            {experts.map((expert, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[280px] sm:w-[300px] md:w-80 snap-center" // Responsive widths
              >
                <div className="flex flex-col items-center group cursor-grab active:cursor-grabbing">
                  {/* Image Container */}
                  <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                    <Image
                      src={expert.image}
                      alt={expert.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 192px, (max-width: 768px) 224px, 256px"
                      priority={index < 3} // Prioritize first 3 images
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="mt-3 sm:mt-4 text-center w-48 sm:w-56 md:w-64">
                    <p className="text-lg sm:text-xl font-medium text-gray-800 group-hover:text-[#4c8cca] transition-colors duration-300 leading-tight">
                      {expert.name}
                    </p>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-gray-600 font-light line-clamp-2 leading-relaxed">
                      {expert.education}
                    </p>
                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-[#4c8cca] font-medium">
                      {expert.experience}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 sm:p-3 shadow-lg border border-gray-200 transition-all hover:scale-110 -mr-2 sm:-mr-3 md:-mr-4"
              aria-label="Scroll right"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        {/* Scroll Indicators */}
        <div className="flex gap-1.5 sm:gap-2 mt-4 sm:mt-5 md:mt-6 flex-wrap justify-center max-w-2xl px-4">
          {experts.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-[#4c8cca] scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to expert ${index + 1}`}
            />
          ))}
        </div>
      </section>
    </>
  );
}