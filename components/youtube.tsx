"use client";
import React, { useState } from "react"; 

const Youtubevideo: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const videos = [
    {
      src: "https://youtube.com/embed/L5PtJvOyoOs",
    },
    {
      src: "https://youtube.com/embed/dyI6oIoVAUY?feature=share",
    },
  ];

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      <section className="py-10 max-[470px]:py-5">
         <div className="text-center mb-8">
        <h2 className="text-[40px] max-[430px]:text-[22px] font-semibold text-[#303030] mx-auto">
          From Acne Scars To Sagging Skin—Hear How Finesse Helped People Fall In Love With Their Reflection Again.
        </h2>

        {/* Stars */}
        <div className="flex justify-center mt-4">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <span key={i} className="text-yellow-500 text-2xl md:text-3xl">★</span>
            ))}
        </div>
      </div>

    <div className="w-full flex flex-col items-center" style={{fontFamily: "'Outfit', sans-serif" }}>
      {/* Video Grid - Centered with larger videos */}
      <div className="flex justify-center w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl w-full">
          {videos.map((video, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-2 w-full"
            >
              <div className="relative w-full aspect-[4/4] bg-black"> {/* Changed to aspect-video for 16:9 ratio */}
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={video.src}
                  title={`Patient testimonial video ${index + 1}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
    </section>
    </>
  );
};

export default Youtubevideo;