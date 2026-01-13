"use client";
import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Amenity {
  id: number;
  name: string;
  icon: React.ReactNode;
  description?: string;
}

const Amenities: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [touchStart, setTouchStart] = useState<number>(0);
  const [touchEnd, setTouchEnd] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const amenities: Amenity[] = [
    {
      id: 1,
      name: "Swimming Pool",
      description: "Olympic-sized pool",
      icon: (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="currentColor"
        >
          <path
            d="M10 50 Q20 40, 30 50 T50 50 T70 50 T90 50"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M10 60 Q20 50, 30 60 T50 60 T70 60 T90 60"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
          <rect x="30" y="20" width="40" height="25" rx="2" />
          <rect x="20" y="45" width="60" height="3" />
        </svg>
      ),
    },
    {
      id: 2,
      name: "Squash Court",
      description: "Professional grade",
      icon: (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="currentColor"
        >
          <rect
            x="25"
            y="20"
            width="50"
            height="60"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
          <line
            x1="25"
            y1="35"
            x2="75"
            y2="35"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="25"
            y1="50"
            x2="75"
            y2="50"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="25"
            y1="65"
            x2="75"
            y2="65"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="50"
            y1="20"
            x2="50"
            y2="80"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect x="30" y="25" width="15" height="8" />
          <rect x="55" y="40" width="15" height="8" />
        </svg>
      ),
    },
    {
      id: 3,
      name: "Children's Play Area",
      description: "Safe & fun zone",
      icon: (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="currentColor"
        >
          <rect x="15" y="45" width="25" height="35" rx="3" />
          <polygon points="27.5,30 15,45 40,45" />
          <circle cx="50" cy="55" r="8" />
          <rect x="45" y="63" width="10" height="20" />
          <circle cx="75" cy="50" r="8" />
          <rect x="70" y="58" width="10" height="15" />
          <rect x="60" y="73" width="10" height="3" />
          <rect x="80" y="73" width="10" height="3" />
        </svg>
      ),
    },
    {
      id: 4,
      name: "Indoor Games",
      description: "Multiple activities",
      icon: (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="currentColor"
        >
          <circle cx="30" cy="35" r="6" />
          <path
            d="M30 41 L25 55 L30 70 M30 55 L35 70"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="70" cy="35" r="6" />
          <path
            d="M70 41 L65 55 L70 70 M70 55 L75 70"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <rect x="45" y="50" width="10" height="15" rx="2" />
          <polygon points="50,45 45,50 55,50" />
          <line
            x1="40"
            y1="60"
            x2="60"
            y2="60"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      id: 5,
      name: "Gymnasium",
      description: "State-of-the-art equipment",
      icon: (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="currentColor"
        >
          <circle cx="35" cy="25" r="7" />
          <path
            d="M35 32 L35 50 M35 40 L25 50 M35 40 L45 35"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M30 50 L35 65 M40 50 L35 65"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="65" cy="45" r="8" />
          <ellipse cx="65" cy="60" rx="15" ry="8" />
          <rect x="68" y="38" width="15" height="4" rx="2" />
          <circle cx="88" cy="40" r="4" />
        </svg>
      ),
    },
    {
      id: 6,
      name: "Multipurpose Hall",
      description: "For events & gatherings",
      icon: (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="currentColor"
        >
          <rect x="20" y="40" width="60" height="40" rx="2" />
          <polygon points="50,20 20,40 80,40" />
          <circle cx="50" cy="30" r="4" />
          <rect x="35" y="55" width="12" height="18" rx="1" />
          <rect x="53" y="55" width="12" height="18" rx="1" />
          <line
            x1="30"
            y1="50"
            x2="70"
            y2="50"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      id: 7,
      name: "Clubhouse",
      description: "Social hub",
      icon: (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="currentColor"
        >
          <rect x="25" y="45" width="50" height="35" rx="2" />
          <polygon points="50,25 20,45 80,45" />
          <rect x="40" y="55" width="8" height="12" />
          <rect x="52" y="55" width="8" height="12" />
          <rect x="35" y="70" width="12" height="10" rx="1" />
          <circle cx="65" cy="60" r="3" />
        </svg>
      ),
    },
  ];

  const itemsPerView = {
    mobile: 1,
    tablet: 3,
    desktop: 5,
  };

  const [itemsToShow, setItemsToShow] = useState<number>(itemsPerView.desktop);

  useEffect(() => {
    const handleResize = (): void => {
      if (window.innerWidth < 640) {
        setItemsToShow(itemsPerView.mobile);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(itemsPerView.tablet);
      } else {
        setItemsToShow(itemsPerView.desktop);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const maxIndex: number = Math.max(0, amenities.length - itemsToShow);

  const handlePrev = (): void => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = (): void => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>): void => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>): void => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (): void => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentIndex < maxIndex) {
      handleNext();
    }
    if (isRightSwipe && currentIndex > 0) {
      handlePrev();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <section ref={sectionRef} className="py-12 px-4 bg-[#f8f7f4]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-10 transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-10"
          }`}
        >
          <h2 className="text-3xl lg:text-[35px] font-normal text-[#D4AF37]">
            Luxurious Amenities
          </h2>
        </div>

        <div className="relative">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="Previous amenities"
            className={`absolute cursor-pointer left-0 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
              currentIndex === 0
                ? "opacity-30 cursor-not-allowed"
                : "opacity-100 hover:bg-amber-600 hover:text-white hover:scale-110 active:scale-95"
            }`}
          >
            <ChevronLeft className="w-5 h-5 text-black" />
          </button>

          <div
            className="overflow-hidden px-1"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              ref={scrollContainerRef}
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / itemsToShow)
                }%)`,
              }}
            >
              {amenities.map((amenity, index) => (
                <div
                  key={amenity.id}
                  className="flex-shrink-0 px-2 md:px-3"
                  style={{
                    width: `${100 / itemsToShow}%`,
                  }}
                >
                  <div
                    className={`bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-4 hover:border-white-800 hover:bg-black hover:bg-opacity-5 transition-all duration-300 group cursor-pointer h-full flex flex-col items-center justify-center ${
                      isVisible ? "animate-scaleIn" : "opacity-0"
                    }`}
                    style={{
                      animationDelay: `${index * 0.1}s`,
                    }}
                  >
                    <div className="flex items-center justify-center mb-1">
                      <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 text-green-800 hover:text-[#757A77] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 transform">
                        {amenity.icon}
                      </div>
                    </div>

                    <h3 className="text-center text-base lg:text-[16px] font-normal text-gray-900 group-hover:text-white transition-colors duration-300">
                      {amenity.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex === maxIndex}
            aria-label="Next amenities"
            className={`absolute cursor-pointer cursor-pointer right-0 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
              currentIndex === maxIndex
                ? "opacity-30 cursor-not-allowed"
                : "opacity-100 hover:bg-amber-600 hover:text-white hover:scale-110 active:scale-95"
            }`}
          >
            <ChevronRight className="w-5 h-5 text-black" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8 md:mt-10">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? "w-8 h-2 bg-amber-600"
                  : "w-2 h-2 bg-amber-300 hover:bg-amber-500"
              }`}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.6s ease-out both;
        }
      `}</style>
    </section>
  );
};

export default Amenities;
