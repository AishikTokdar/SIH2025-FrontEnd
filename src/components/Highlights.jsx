import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import PlaceholderIcon from "../assets/placeholderIcon";

const Highlights = () => {
  const { t } = useContext(LanguageContext);

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
          {t.keyBenefits}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {/* Card 1 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="p-4 mb-4 rounded-full bg-green-100">
              <PlaceholderIcon path={<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />} />
            </div>
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              {t.increasedYieldsTitle}
            </h3>
            <p className="text-gray-600">{t.increasedYieldsDesc}</p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="p-4 mb-4 rounded-full bg-green-100">
              <PlaceholderIcon path={<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />} />
            </div>
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              {t.reducedCostsTitle}
            </h3>
            <p className="text-gray-600">{t.reducedCostsDesc}</p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="p-4 mb-4 rounded-full bg-green-100">
              <PlaceholderIcon path={<path d="M8 7V3h8v4" />} />
            </div>
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              {t.sustainableFarmingTitle}
            </h3>
            <p className="text-gray-600">{t.sustainableFarmingDesc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
