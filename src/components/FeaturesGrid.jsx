// src/components/FeaturesGrid.js
import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

// Feature Item Component
const FeatureItem = ({ title, description, iconPath }) => {
  return (
    <div className="flex flex-col items-center text-center p-8 bg-white rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-full mb-4">
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          {iconPath}
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

// Features Grid Component
const FeaturesGrid = () => {
  const { t } = useContext(LanguageContext);

  const features = [
    {
      title: t.yieldPrediction,
      description: "Forecast your harvest size with high accuracy using historical data and AI models.",
      iconPath: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h4m-4-3h4m-2-12v6m0 4v2" />,
    },
    {
      title: "Pest & Disease Detection",
      description: "Quickly identify crop threats with our AI-powered image analysis.",
      iconPath: <path d="M21 21l-4.35-4.35M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />,
    },
    {
      title: "Watering Schedules",
      description: "Get precise, personalized irrigation plans based on weather and soil data.",
      iconPath: <path d="M12 22a7 7 0 0 0 7-7c0-1.85-1-3.64-3-5.24a5.9 5.9 0 0 1-4-5.26 6 6 0 0 0-6 6c0 1.85 1 3.64 3 5.24a5.9 5.9 0 0 1 4 5.26z" />,
    },
    {
      title: "Nutrient Analysis",
      description: "Receive real-time recommendations for optimal fertilization and soil health.",
      iconPath: <path d="M17.5 13a4.5 4.5 0 0 1 0 9M6.5 13a4.5 4.5 0 0 0 0 9m-4-8a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1l-1 5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1l-1-5zM12 2v20" />,
    },
    {
      title: "Weather Forecast",
      description: "Stay ahead of the curve with hyper-local weather predictions for your farm.",
      iconPath: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />,
    },
    {
      title: "Market Insights",
      description: "Get personalized market trends to maximize your profit on every harvest.",
      iconPath: <path d="M18 10h-2m-8 0H4m10 0a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2z" />,
    },
  ];

  return (
    <section id="features" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">{t.featuresSection}</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">{t.featuresSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureItem
              key={index}
              title={feature.title}
              description={feature.description}
              iconPath={feature.iconPath}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
