"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const floorPlans = [
  {
    id: 1,
    title: "2 BHK Floor Plan",
    image:
      "https://images.unsplash.com/photo-1503174971373-b1f69850bded?w=800&h=600&fit=crop",
    type: "floor",
    area: "1,200 sq.ft",
  },
  {
    id: 2,
    title: "Master Plan",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    type: "master",
    area: "5 Acres",
  },
  {
    id: 3,
    title: "3 BHK Floor Plan",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    type: "floor",
    area: "1,800 sq.ft",
  },
  {
    id: 4,
    title: "Amenities Layout",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
    type: "amenities",
    area: "Premium",
  },
  {
    id: 5,
    title: "4 BHK Penthouse",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop",
    type: "floor",
    area: "2,500 sq.ft",
  },
];

export default function Floor() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // Auto-play slider
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === 0 ? floorPlans.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === floorPlans.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: any) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: any) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    }
    if (isRightSwipe) {
      handlePrev();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  const getVisibleSlides = () => {
    const slides = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + floorPlans.length) % floorPlans.length;
      slides.push({ ...floorPlans[index], position: i });
    }
    return slides;
  };

  return (
    <section className="py-15 px-8 bg-gradient-to-b from-amber-50 to-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-15 animate-fadeIn">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-[#D4AF37] mb-2">
            Floor Plan & Master Plan
          </h2>
        </div>

        {/* Desktop Slider - 3 Cards */}
        <div className="hidden md:block relative">
          <div className="flex items-center justify-center gap-6 lg:gap-8 perspective-1000">
            {getVisibleSlides().map((slide, idx) => (
              <div
                key={slide.id}
                className={`transition-all duration-500 ease-out ${
                  slide.position === 0
                    ? "scale-110 z-20 opacity-100"
                    : "scale-90 z-10 opacity-60"
                } ${slide.position === -1 ? "-rotate-y-12" : ""} ${
                  slide.position === 1 ? "rotate-y-12" : ""
                }`}
                onClick={() => {
                  if (slide.position !== 0) {
                    const newIndex =
                      (currentIndex + slide.position + floorPlans.length) %
                      floorPlans.length;
                    goToSlide(newIndex);
                  }
                }}
              >
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-3xl transition-shadow duration-300 w-80 lg:w-96">
                  <div className="relative h-64 lg:h-80 overflow-hidden">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl font-bold mb-1">{slide.title}</h3>
                      <p className="text-sm opacity-90">{slide.area}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handlePrev}
            disabled={isAnimating}
            className="absolute left-0 cursor-pointer top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 disabled:opacity-50 z-30"
          >
            <ChevronLeft className="w-6 h-6 text-black" />
          </button>
          <button
            onClick={handleNext}
            disabled={isAnimating}
            className="absolute right-0 cursor-pointer top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 disabled:opacity-50 z-30"
          >
            <ChevronRight className="w-6 h-6 text-black" />
          </button>
        </div>

        <div className="md:hidden relative">
          <div
            className="flex items-center justify-center"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="w-full max-w-sm animate-slideIn">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={floorPlans[currentIndex].image}
                    alt={floorPlans[currentIndex].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-bold mb-1">
                      {floorPlans[currentIndex].title}
                    </h3>
                    <p className="text-sm opacity-90">
                      {floorPlans[currentIndex].area}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handlePrev}
            disabled={isAnimating}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 disabled:opacity-50"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            disabled={isAnimating}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 disabled:opacity-50"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {floorPlans.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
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
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }

        .perspective-1000 {
          perspective: 1000px;
        }

        .rotate-y-12 {
          transform: rotateY(12deg);
        }

        .-rotate-y-12 {
          transform: rotateY(-12deg);
        }

        .shadow-3xl {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
        }
      `}</style>
    </section>
  );
}
