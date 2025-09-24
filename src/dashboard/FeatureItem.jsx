import React from "react";
import PlaceholderIcon from "../assets/placeholderIcon";

const FeatureItem = ({ title, description, iconPath }) => (
  <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow">
    <div className="p-4 mb-4 rounded-full bg-green-100">
      <PlaceholderIcon path={iconPath} />
    </div>
    <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600 text-center">{description}</p>
  </div>
);

export default FeatureItem;
