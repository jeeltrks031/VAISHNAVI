"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section className="relative w-full py-24 overflow-hidden" id="contact">
      <div
        className="absolute inset-0 bg-fixed"
        style={{
          backgroundImage:
            "url('https://vaishnaviatone.bangalore-luxuryresidence.com/images/gallery/8.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative max-w-6xl mx-auto px-4 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 shadow-2xl">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-black/90 text-white p-10"
          >
            <h2 className="text-3xl font-serif mb-2">Book Site Visit Today!</h2>
            <p className="mb-6 text-gray-300">
              Enter your details to get callback!
            </p>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name*"
                className="w-full px-4 py-3 rounded-md bg-white text-black outline-none"
              />
              <input
                type="email"
                placeholder="Email*"
                className="w-full px-4 py-3 rounded-md bg-white text-black outline-none"
              />
              <input
                type="tel"
                placeholder="Mobile*"
                className="w-full px-4 py-3 rounded-md bg-white text-black outline-none"
              />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 px-12 py-3 rounded-full bg-gradient-to-r from-[#6d5200] to-[#d4af37] text-black font-medium tracking-wide"
              >
                Submit
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white p-10 flex flex-col justify-center gap-8"
          >
            <Info icon={<Phone />} label="Call Us" value="+91 9773069318" />
            <Info
              icon={<Phone size={22} />}
              label="Whatsapp Us"
              value="+91 9773069318"
            />
            <Info
              icon={<MapPin />}
              label="Address"
              value="Banashankari, Bengaluru"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Info = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex flex-col items-center text-center gap-3">
    <div className="w-14 h-14 rounded-full border flex items-center justify-center text-black">
      {icon}
    </div>
    <p className="font-serif text-xl">
      <span className="font-normal text-black">{label}:</span>{" "}
      <span className="text-gray-600">{value}</span>
    </p>
  </div>
);

export default Contact;
