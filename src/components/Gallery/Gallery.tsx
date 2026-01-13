"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Gallery = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      label: "Outdoor Seating Area",
    },
    {
      url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&h=800&fit=crop",
      label: "Canopy Court",
    },
    {
      url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop",
      label: "Cascaded Bird View",
    },
    {
      url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=800&fit=crop",
      label: "Luxury Apartment",
    },
    {
      url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&h=800&fit=crop",
      label: "Modern Interior",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, galleryImages.length]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const getVisibleImages = () => {
    const prev =
      currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    const next = (currentIndex + 1) % galleryImages.length;
    return [prev, currentIndex, next];
  };

  const visibleIndices = getVisibleImages();

  return (
    <section
      ref={sectionRef}
      className="relative bg-black py-10 md:py-15 overflow-hidden"
    >
      <div
        className={`text-center mb-16 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2
          className="text-4xl lg:text-5xl font-serif"
          style={{ color: "#D4AF37" }}
        >
          Gallery
        </h2>
      </div>

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="relative h-[400px] md:h-[450px] lg:h-[350px]">
          <div className="absolute inset-0 flex items-center justify-center gap-4 md:gap-6">
            {visibleIndices.map((imageIndex, position) => {
              const isCenter = position === 1;
              const isLeft = position === 0;
              const isRight = position === 2;

              return (
                <div
                  key={imageIndex}
                  className={`relative transition-all duration-700 ease-out ${
                    isCenter
                      ? "w-full md:w-[50%] lg:w-[45%] h-full z-20 scale-100 opacity-100"
                      : "w-[30%] md:w-[25%] h-[80%] z-10 scale-90 opacity-60 hidden md:block"
                  } ${isLeft ? "md:-translate-x-8" : ""} ${
                    isRight ? "md:translate-x-8" : ""
                  }`}
                  style={{
                    animation:
                      isInView && isCenter
                        ? "fadeScale 0.7s cubic-bezier(0.22, 1, 0.36, 1) both"
                        : "none",
                  }}
                >
                  <div className="relative w-full h-full overflow-hidden border-2 border-yellow-600/50">
                    <img
                      src={galleryImages[imageIndex].url}
                      alt={galleryImages[imageIndex].label}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-300 ${
                        isCenter ? "bg-black/0" : "bg-black/40"
                      }`}
                    ></div>
                  </div>

                  {isCenter && (
                    <div
                      className="absolute bottom-4 left-4 px-4 py-2 bg-black/70 backdrop-blur-sm"
                      style={{
                        animation: "fadeIn 0.5s ease-out 0.3s both",
                      }}
                    >
                      <p className="text-white text-sm md:text-base tracking-wider font-light">
                        {galleryImages[imageIndex].label}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={goToPrevious}
          className="absolute cursor-pointer left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center hover:bg-yellow-600 hover:text-white transition-all duration-300 shadow-lg z-30 group"
          style={{
            animation: isInView
              ? "slideInLeft 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both"
              : "none",
          }}
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-gray-800 group-hover:text-white transition-colors duration-300" />
        </button>

        <button
          onClick={goToNext}
          className="absolute cursor-pointer right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center hover:bg-yellow-600 hover:text-white transition-all duration-300 shadow-lg z-30 group"
          style={{
            animation: isInView
              ? "slideInRight 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both"
              : "none",
          }}
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-gray-800 group-hover:text-white transition-colors duration-300" />
        </button>

        <div
          className={`flex justify-center gap-3 mt-12 transition-all duration-1000 delay-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAutoPlaying(false);
                setCurrentIndex(index);
              }}
              className={`transition-all duration-300 ${
                index === currentIndex
                  ? "w-12 h-2 bg-yellow-600"
                  : "w-2 h-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div
        className={`text-center mt-8 transition-all duration-1000 delay-800 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-white/60 text-sm tracking-wider">
          {currentIndex + 1} / {galleryImages.length}
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px) translateY(-50%);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateY(-50%);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(40px) translateY(-50%);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateY(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
