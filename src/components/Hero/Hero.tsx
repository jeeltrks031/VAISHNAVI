"use client";

import React, { useEffect, useRef, useState } from "react";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "OVERVIEW",
    "PRICE",
    "GALLERY",
    "FLOORPLAN",
    "AMENITIES",
    "LOCATION",
    "CONTACT",
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 50
          ? "bg-black/95 backdrop-blur-md shadow-lg"
          : "bg-black/70"
          }`}
      >
        <nav className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3 text-white tracking-widest">
              <div className="w-9 h-9 bg-yellow-600 rounded flex items-center justify-center">
                <span className="text-black font-bold">V</span>
              </div>
              <span className="text-sm font-light">VAISHNAVI</span>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              {/* {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white text-xs tracking-widest font-light hover:text-yellow-500 transition relative group"
                >
                  {link}
                  <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-yellow-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))} */}

              {navLinks.map((link) => {
                const sectionId = link.toLowerCase();
                return (
                  <a
                    key={link}
                    href={`#${sectionId}`}
                    onClick={(e) => scrollToSection(e, sectionId)}
                    className="text-white/80 hover:text-yellow-400 text-sm font-medium transition-colors duration-300"
                  >
                    {link}
                  </a>
                );
              })}
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              />

              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="fixed top-0 right-0 h-screen w-[80%] max-w-sm bg-black/95 backdrop-blur-lg z-50 lg:hidden"
              >
                <div className="flex flex-col h-full px-6 py-8">
                  <div className="flex justify-end mb-8">
                    <button onClick={() => setMenuOpen(false)}>
                      <X className="text-white" size={28} />
                    </button>
                  </div>

                  <nav className="flex flex-col gap-6">
                    {navLinks.map((link) => (
                      <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        onClick={() => setMenuOpen(false)}
                        className="text-white text-sm tracking-widest hover:text-yellow-500 transition"
                      >
                        {link}
                      </a>
                    ))}
                  </nav>

                  <div className="mt-auto flex flex-col gap-4">
                    <button className="w-full py-3 rounded-full bg-gradient-to-r from-yellow-700 to-yellow-500 text-black font-medium">
                      Book Site Visit
                    </button>

                    <button className="w-full py-3 rounded-full border border-white text-white">
                      Download Brochure
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      <section
        ref={sectionRef}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.4}px)`,
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-xl text-white"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6">
              Homes Where <br />
              <span className="text-yellow-500">Life Comes Alive</span>
            </h1>

            <p className="text-gray-300 mb-8 leading-relaxed">
              Luxury 3 & 4 BHK residences at Banashankari, Bengaluru.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 cursor-pointer rounded-full bg-gradient-to-r from-yellow-700 to-yellow-500 text-black font-medium hover:scale-105 transition">
                Book Site Visit
              </button>

              <button className="px-8 py-3 cursor-pointer rounded-full border border-white text-white hover:bg-white hover:text-black transition">
                Download Brochure
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Hero;
