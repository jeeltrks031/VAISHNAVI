import React from "react";

const AboutGrp = () => {
  return (
    <>
      <section className="py-12 px-4 bg-[#f8f7f4]" id="about">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 transition-all duration-1000">
            <h2 className="text-3xl lg:text-[35px] font-normal text-[#D4AF37] mb-4">
              About Vaishnavi Group
            </h2>
            <p className="text-gray-700 text-[16px] leading-relaxed">
              For over 25 years, Vaishnavi Group has been building from the
              heart, crafting inspiring residential, commercial, and
              built-to-suit spaces covering 18 million sq. ft. Our promise of
              ahead-of-schedule delivery, paired with an unwavering commitment
              to sustainability, has earned us 40+ prestigious national and
              international awards and the trust of 6,000+ happy families.
              Guided by integrity and emotion, each project reflects our belief
              that a home is where memories are built, and the future thrives.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutGrp;
