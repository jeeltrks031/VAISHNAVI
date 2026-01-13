// import React from "react";
// import OverViewImg from "../../assest/about.png";

// const Overview = () => {
//   return (
//     <section className="relative min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-900 text-white py-16 md:py-24 overflow-hidden">
//       <div className="absolute inset-0 opacity-10 pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-600 rounded-full blur-3xl"></div>
//         <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-600 rounded-full blur-3xl"></div>
//       </div>

//       <div className="container max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
//         <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
//           <div className="w-full lg:w-2/2">
//             <h1 className="text-4xl lg:text-[40px] font-normal text-[#DBAD14] leading-tight mb-4">
//               Vaishnavi AT-One Krishna
//               <br /> Brindavan
//             </h1>
//             <h2 className="text-2xl md:text-[26px] font-normal text-gray-300 mb-4">
//               Homes Where Life Comes Alive
//             </h2>
//             <p className="text-gray-300 leading-relaxed text-[16px]">
//               In the heart of Banashankari, Bengaluru, Vaishnavi AT-One Krishna
//               Brindavan unfolds as an address defined by modern luxury and
//               abundant greenery. At the heart of Krishna Brindavan, a central
//               courtyard-style theme unfolds, draped in lush greenery and a
//               cascade of vibrant blooms, crafting an oasis of timeless serenity
//               between the two towers. Enhancing this rare harmony with nature is
//               more than one acre of forested garden, an expansive green
//               sanctuary that elevates the living experience for every resident.
//               <br />
//               TAs you move deeper into the experience, two elegant towers rise
//               gracefully, housing 359 residences thoughtfully planned to bring
//               in light, openness, and scenic views. The 3 BHK and 4 BHK layouts
//               are crafted for those who seek expanse, refinement, and harmony in
//               their living spaces. Here, life transcends the ordinary, unfolding
//               into exceptional lifestyle privileges; a signature clubhouse
//               crafted for indulgence and connection, an iconic infinity-edge
//               pool that seamlessly merges with the skyline and curated amenities
//               that elevate everyday luxury.
//             </p>
//           </div>

//           <div className="relative overflow-hidden group">
//             <img
//               src={OverViewImg.src}
//               alt="Vaishnavi AT-One Krishna Brindavan"
//               className="w-auto h-auto md:min-h-screen md:w-min-w-screen"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Overview;

"use client";

import React from "react";
import { motion } from "framer-motion";
import OverViewImg from "../../assest/about.png";

const Overview = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-900 text-white py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-600 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-600 rounded-full blur-3xl"></div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
          {/* Left side - Text content with animation */}
          <motion.div
            className="w-full lg:w-2/2"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <motion.h1
              className="text-4xl lg:text-[40px] font-normal text-[#DBAD14] leading-tight mb-4"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Vaishnavi AT-One Krishna
              <br /> Brindavan
            </motion.h1>

            <motion.h2
              className="text-2xl md:text-[26px] font-normal text-gray-300 mb-4"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              Homes Where Life Comes Alive
            </motion.h2>

            <motion.p
              className="text-gray-300 leading-relaxed text-[16px]"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              In the heart of Banashankari, Bengaluru, Vaishnavi AT-One Krishna
              Brindavan unfolds as an address defined by modern luxury and
              abundant greenery. At the heart of Krishna Brindavan, a central
              courtyard-style theme unfolds, draped in lush greenery and a
              cascade of vibrant blooms, crafting an oasis of timeless serenity
              between the two towers. Enhancing this rare harmony with nature is
              more than one acre of forested garden, an expansive green
              sanctuary that elevates the living experience for every resident.
              <br />
              As you move deeper into the experience, two elegant towers rise
              gracefully, housing 359 residences thoughtfully planned to bring
              in light, openness, and scenic views. The 3 BHK and 4 BHK layouts
              are crafted for those who seek expanse, refinement, and harmony in
              their living spaces. Here, life transcends the ordinary, unfolding
              into exceptional lifestyle privileges; a signature clubhouse
              crafted for indulgence and connection, an iconic infinity-edge
              pool that seamlessly merges with the skyline and curated amenities
              that elevate everyday luxury.
            </motion.p>
          </motion.div>

          {/* Right side - Image with animation */}
          <motion.div
            className="relative overflow-hidden group"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          >
            <motion.img
              src={OverViewImg.src}
              alt="Vaishnavi AT-One Krishna Brindavan"
              className="w-auto h-auto md:min-h-screen md:w-min-w-screen"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Overview;
