import React from "react";
import PlaceholderIcon from "../assets/placeholderIcon";

const ActionCard = ({ title, description, icon }) => (
  <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center space-y-4 hover:shadow-lg transition-shadow">
    <div className="p-3 rounded-full bg-green-100">
      <PlaceholderIcon path={icon} />
    </div>
    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    <p className="text-gray-600">{description}</p>
    <button className="px-4 py-2 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors">
      Get Started
    </button>
  </div>
);

export default ActionCard;
