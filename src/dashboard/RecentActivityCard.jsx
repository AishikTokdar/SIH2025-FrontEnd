import React from "react";

const RecentActivityCard = () => {
  const activities = [
    "Yield Prediction (Wheat 4.2 t/ha, 2 hours ago)",
    "Crop Recommendation (Rice, Corn, Soybean - 1 day ago)",
    "Irrigation Advice (Water 3x per week - 2 days ago)",
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-semibold text-gray-800 mb-2">Recent Activity</h3>
      <ul className="text-gray-700 text-sm space-y-2">
        {activities.map((a, i) => <li key={i}>{a}</li>)}
      </ul>
    </div>
  );
};

export default RecentActivityCard;
