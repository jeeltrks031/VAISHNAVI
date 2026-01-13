// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import { Phone, MessageCircle } from "lucide-react";
// import b1Img from "../../assest/b1.jpg";

// const Hero = () => {
//   const sectionRef = useRef<HTMLDivElement | null>(null);
//   const [isInView, setIsInView] = useState(false);
//   const [scrollY, setScrollY] = useState(0);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsInView(true);
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (sectionRef.current) observer.observe(sectionRef.current);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrollY(window.scrollY);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navLinks = [
//     "OVERVIEW",
//     "PRICE",
//     "GALLERY",
//     "FLOORPLAN",
//     "AMENITIES",
//     "LOCATION",
//     "CONTACT",
//   ];

//   return (
//     <>
//       {/* Header */}
//       <header
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//           scrollY > 50
//             ? "bg-black/95 backdrop-blur-md shadow-lg"
//             : "bg-black/80"
//         }`}
//       >
//         <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-20">
//             {/* Left - Logos */}
//             <div className="flex items-center gap-6">
//               <div className="flex items-center gap-3">
//                 {/* Vaishnavi Logo */}
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
//                     <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
//                       <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
//                     </svg>
//                   </div>
//                   <div className="text-white font-light text-sm tracking-wider">
//                     VAISHNAVI
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Center - Navigation */}
//             <div className="hidden lg:flex items-center gap-8">
//               {navLinks.map((link, index) => (
//                 <a
//                   key={index}
//                   href={`#${link.toLowerCase()}`}
//                   className="text-white text-xs tracking-wider font-light hover:text-yellow-500 transition-colors duration-300 relative group"
//                 >
//                   {link}
//                   <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300"></span>
//                 </a>
//               ))}
//             </div>

//             {/* Right - Contact Icons */}
//             <div className="flex items-center gap-3">
//               <a
//                 href="tel:+1234567890"
//                 className="w-12 h-12 bg-yellow-600 hover:bg-yellow-700 flex items-center justify-center transition-colors duration-300"
//               >
//                 <Phone className="w-5 h-5 text-white" />
//               </a>
//               <a
//                 href="https://wa.me/1234567890"
//                 className="w-12 h-12 bg-green-600 hover:bg-green-700 flex items-center justify-center transition-colors duration-300"
//               >
//                 <MessageCircle className="w-5 h-5 text-white" />
//               </a>
//             </div>
//           </div>
//         </nav>
//       </header>

//       {/* Hero Section */}
//       <section
//         ref={sectionRef}
//         className="relative min-h-screen flex items-center overflow-hidden"
//       >
//         {/* Background Image with Parallax */}
//         <div
//           className="absolute inset-0"
//           style={{
//             transform: `translateY(${scrollY * 0.5}px)`,
//             transition: "transform 0.1s ease-out",
//           }}
//         >
//           <img
//             src={b1Img.src}
//             alt="Vaishnavi At-One Krishna Brindavan"
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
//         </div>

//         {/* Content */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
//           <div className="max-w-3xl">
//             {/* Main Title */}
//             <div
//               className={`mb-6 transition-all duration-1000 ${
//                 isInView
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-12"
//               }`}
//             >
//               <h1
//                 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-2"
//                 style={{ color: "#D4AF37" }}
//               >
//                 VAISHNAVI AT-ONE
//               </h1>
//               <h2
//                 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
//                 style={{ color: "#D4AF37" }}
//               >
//                 KRISHNA BRINDAVAN
//               </h2>
//             </div>

//             {/* Location */}
//             <div
//               className={`mb-8 transition-all duration-1000 delay-200 ${
//                 isInView
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-12"
//               }`}
//             >
//               <p className="text-white text-lg md:text-xl font-light tracking-wider">
//                 AT BANASHANKARI, BANGALORE
//               </p>
//               <div className="w-20 h-0.5 bg-yellow-600 mt-4"></div>
//             </div>

//             {/* Property Details */}
//             <div
//               className={`space-y-4 mb-10 transition-all duration-1000 delay-400 ${
//                 isInView
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-12"
//               }`}
//             >
//               <p className="text-white text-xl md:text-2xl font-light tracking-wide">
//                 3 AND 4 BHK APARTMENTS
//               </p>
//               <p className="text-yellow-500 text-2xl md:text-3xl font-bold">
//                 ₹ 3.50 CR* ONWARDS
//               </p>
//             </div>

//             {/* CTA Button */}
//             <div
//               className={`transition-all duration-1000 delay-600 ${
//                 isInView
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-12"
//               }`}
//             >
//               <button className="group relative px-10 py-4 border-2 border-yellow-600 text-white text-sm tracking-[0.2em] font-light overflow-hidden transition-all duration-300 hover:text-black">
//                 <span className="absolute inset-0 bg-yellow-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
//                 <span className="relative z-10">REQUEST A CALLBACK</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Scroll Indicator */}
//         <div
//           className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-800 ${
//             isInView ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           <div className="flex flex-col items-center gap-2">
//             <span className="text-white text-xs tracking-widest">SCROLL</span>
//             <div className="w-px h-16 bg-white/30 relative overflow-hidden">
//               <div
//                 className="absolute top-0 left-0 w-full h-full bg-white"
//                 style={{
//                   animation: "scrollLine 2s ease-in-out infinite",
//                 }}
//               ></div>
//             </div>
//           </div>
//         </div>

//         {/* Decorative Elements */}
//         <div className="absolute top-20 right-10 w-32 h-32 border border-yellow-600/20 rounded-full animate-pulse"></div>
//         <div className="absolute bottom-20 left-10 w-24 h-24 border border-yellow-600/20 rounded-full animate-pulse delay-1000"></div>
//       </section>

//       <style jsx>{`
//         @keyframes scrollLine {
//           0% {
//             transform: translateY(-100%);
//           }
//           100% {
//             transform: translateY(100%);
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default Hero;

// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import { Phone, MessageCircle } from "lucide-react";

// const Hero = () => {
//   const sectionRef = useRef<HTMLDivElement | null>(null);
//   const [isInView, setIsInView] = useState(false);
//   const [scrollY, setScrollY] = useState(0);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsInView(true);
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (sectionRef.current) observer.observe(sectionRef.current);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrollY(window.scrollY);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navLinks = [
//     "OVERVIEW",
//     "PRICE",
//     "GALLERY",
//     "FLOORPLAN",
//     "AMENITIES",
//     "LOCATION",
//     "CONTACT",
//   ];

//   return (
//     <>
//       <header
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//           scrollY > 50
//             ? "bg-black/95 backdrop-blur-md shadow-lg"
//             : "bg-black/80"
//         }`}
//       >
//         <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-20">
//             {/* Left - Logos */}
//             <div className="flex items-center gap-6">
//               <div className="flex items-center gap-3">
//                 {/* Vaishnavi Logo */}
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
//                     <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
//                       <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
//                     </svg>
//                   </div>
//                   <div className="text-white font-light text-sm tracking-wider">
//                     VAISHNAVI
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Center - Navigation */}
//             <div className="hidden lg:flex items-center gap-8">
//               {navLinks.map((link, index) => (
//                 <a
//                   key={index}
//                   href={`#${link.toLowerCase()}`}
//                   className="text-white text-xs tracking-wider font-light hover:text-yellow-500 transition-colors duration-300 relative group"
//                 >
//                   {link}
//                   <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300"></span>
//                 </a>
//               ))}
//             </div>
//           </div>
//         </nav>
//       </header>

//       <section
//         ref={sectionRef}
//         className="relative min-h-screen flex items-center overflow-hidden"
//       >
//         <div
//           className="absolute inset-0"
//           style={{
//             transform: `translateY(${scrollY * 0.5}px)`,
//             transition: "transform 0.1s ease-out",
//           }}
//         >
//           <img
//             src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&h=1080&fit=crop"
//             alt="Vaishnavi At-One Krishna Brindavan"
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
//         </div>

//         <div className="absolute top-20 right-10 w-32 h-32 border border-yellow-600/20 rounded-full animate-pulse"></div>
//         <div className="absolute bottom-20 left-10 w-24 h-24 border border-yellow-600/20 rounded-full animate-pulse delay-1000"></div>
//       </section>

//       <style jsx>{`
//         @keyframes scrollLine {
//           0% {
//             transform: translateY(-100%);
//           }
//           100% {
//             transform: translateY(100%);
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default Hero;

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

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrollY > 50
            ? "bg-black/95 backdrop-blur-md shadow-lg"
            : "bg-black/70"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 text-white tracking-widest">
              <div className="w-9 h-9 bg-yellow-600 rounded flex items-center justify-center">
                <span className="text-black font-bold">V</span>
              </div>
              <span className="text-sm font-light">VAISHNAVI</span>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white text-xs tracking-widest font-light hover:text-yellow-500 transition relative group"
                >
                  {link}
                  <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-yellow-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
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
