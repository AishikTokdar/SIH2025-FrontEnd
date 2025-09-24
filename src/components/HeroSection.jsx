import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const HeroSection = () => {
  const { t } = useContext(LanguageContext);

  return (
    <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20 px-4 text-center">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-6">
          {t.heroTitle}
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-prose mx-auto">
          {t.heroSubtitle}
        </p>
        <div className="flex justify-center space-x-4">
          <button className="px-8 py-3 bg-green-600 text-white font-bold rounded-full text-lg hover:bg-green-700 transition-transform transform hover:scale-105 shadow-xl">
            {t.startTrial}
          </button>
          <button className="px-8 py-3 border-2 border-green-600 text-green-600 font-bold rounded-full text-lg hover:bg-green-600 hover:text-white transition-colors">
            {t.learnMore}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
