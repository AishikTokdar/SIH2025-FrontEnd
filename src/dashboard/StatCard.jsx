import React from "react";
import PlaceholderIcon from "../assets/placeholderIcon";

const StatCard = ({ title, value, info, icon }) => (
  <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4">
    <div className="p-3 rounded-full bg-green-100">
      <PlaceholderIcon path={icon} />
    </div>
    <div>
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="text-gray-700 text-xl font-bold">{value}</p>
      <p className="text-green-600">{info}</p>
    </div>
  </div>
);

export default StatCard;
