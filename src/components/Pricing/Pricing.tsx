"use client";

import { motion } from "framer-motion";

const pricingData = [
  {
    title: "3 BHK",
    sba: "1870 - 2070 sq. ft.",
    price: "3.50 Cr* Onwards",
  },
  {
    title: "4 BHK",
    sba: "2566 sq. ft.",
    price: "4.76 Cr* Onwards",
  },
];

export default function Pricing() {
  return (
    <section className="relative w-full py-24 px-4 bg-[#f8f7f4] overflow-hidden" id="price">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center text-3xl sm:text-4xl md:text-5xl font-serif text-[#b08a1e] mb-16"
      >
        Pricing Details
      </motion.h2>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {pricingData.map((item, index) => (
          <PricingCard key={index} data={item} index={index} />
        ))}
      </div>
    </section>
  );
}

function PricingCard({
  data,
  index,
}: {
  data: { title: string; sba: string; price: string };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="relative bg-[#efe9dd] rounded-[60px] py-6 text-center shadow-lg"
    >
      <h3 className="text-3xl font-serif text-[#b08a1e] mb-2">{data.title}</h3>

      <Divider />

      {/* SBA */}
      <p className="text-sm tracking-widest text-black mt-6">SBA :</p>
      <p className="text-xl font-serif text-[#b08a1e] mt-2">{data.sba}</p>

      <Divider />

      {/* PRICE */}
      <p className="text-sm tracking-widest text-black mt-6">Price :</p>
      <p className="text-2xl font-serif text-[#b08a1e] mt-2">{data.price}</p>

      {/* BUTTON */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-6 px-8 py-4 cursor-pointer rounded-full text-white font-medium 
        bg-gradient-to-r from-[#3b2d00] via-[#7a5c00] to-[#3b2d00]
        shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)]
        transition"
      >
        Request Price Breakup
      </motion.button>
    </motion.div>
  );
}

/* DIVIDER */
function Divider() {
  return (
    <div className="flex justify-center my-3">
      <span className="block w-16 h-[2px] bg-[#b08a1e]" />
    </div>
  );
}
