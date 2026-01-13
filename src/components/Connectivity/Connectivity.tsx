"use client";

import React from "react";
import { MapPin } from "lucide-react";

const Connectivity: React.FC = () => {
  return (
    <section className="w-full bg-[#f4e6d6] py-20" id="connectivity">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-serif text-[#b08a1e] mb-14">
          Premium Connectivity
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
          <div className="w-full h-full border border-[#b08a1e] overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=Vaishnavi%20AT-One%20Krishna%20Brindavan&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              className="border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="relative bg-black text-white border border-[#b08a1e] p-8 flex flex-col justify-between">
            <ul className="space-y-5">
              <li className="flex gap-4">
                <MapPin className="text-red-500 mt-1" />
                <p>
                  <span className="font-normal">IT Hubs:</span> Bellandur, HSR
                  Layout, and Electronic City.
                </p>
              </li>

              <li className="flex gap-4">
                <MapPin className="text-red-500 mt-1" />
                <p>
                  <span className="font-normal">Metro Stations:</span> Ensuring
                  swift connectivity across Bengaluru.
                </p>
              </li>

              <li className="flex gap-4">
                <MapPin className="text-red-500 mt-1" />
                <p>
                  <span className="font-normal">Renowned Hospitals:</span>{" "}
                  Quality healthcare within close reach.
                </p>
              </li>

              <li className="flex gap-4">
                <MapPin className="text-red-500 mt-1" />
                <p>
                  <span className="font-normal">Shopping & Recreation:</span>{" "}
                  Premium malls and iconic performing arts theatres.
                </p>
              </li>

              <li className="flex gap-4">
                <MapPin className="text-red-500 mt-1" />
                <p>
                  <span className="font-normal">Tree-Lined Roads:</span> A
                  neighborhood retaining Bengaluru’s old-world charm.
                </p>
              </li>
            </ul>

            <div className="mt-5">
              <button className="bg-gradient-to-r cursor-pointer from-[#7a5c0a] to-[#c8a23d] text-black px-8 py-3 rounded-full font-medium hover:opacity-90 transition">
                Location Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Connectivity;
