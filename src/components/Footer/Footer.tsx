"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-white text-gray-300 pt-16 overflow-hidden border-t border-amber-900/30">
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="inline-block mb-6"
            >
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">DCS</span>
                </div>
                <span className="text-2xl md:text-3xl text-black">
                  PREFERRED PARTNER
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.9 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{ letterSpacing: "1px" }}
              className="text-[12px] leading-relaxed mx-auto mb-4 text-black"
            >
              Marketed By Authorised Channel Partner | RERA Registration No:{" "}
              <span className="text-black font-medium">
                PRM/KA/RERA/1251/446/AG/201012/002062
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="text-[12px] leading-relaxed opacity-85 space-y-2 mx-auto text-black"
            >
              <p style={{ letterSpacing: "1px" }}>
                <strong>Disclaimer: </strong> The information provided on this
                website is intended exclusively for informational purposes and
                should not be construed as an offer of services. This site is
                managed by a RERA authorized real estate agent namely Damani
                Consulting Services. The pricing information presented on this
                website is subject to alteration without advance notification,
                and the assurance of property availability cannot be guaranteed.
                The images showcased on this website are for representational
                purposes only and may not accurately reflect the actual
                properties. We may share your data with Real Estate Regulatory
                Authority (RERA) registered Developers for further processing as
                necessary. Additionally, we may send updates and information to
                the mobile number or email address registered with us. All
                rights reserved. The content, design, and information on this
                website are protected by copyright and other intellectual
                property rights. Any unauthorized use or reproduction of the
                content may violate applicable laws.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
