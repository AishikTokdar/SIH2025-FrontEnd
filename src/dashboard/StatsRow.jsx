import React from "react";
import StatCard from "./StatCard";

const StatsRow = () => {
  const stats = [
    { title: "This Season", value: "12.5 ha", info: "+5% vs last season", icon: <path d="M12 2L2 7l10 5 10-5-10-5z" /> },
    { title: "Predicted Yield", value: "4.2 t/ha", info: "Above average", icon: <path d="M14 2H6a2 2 0 0 0-2 2v16h12V4z" /> },
    { title: "Water Usage", value: "850 L", info: "-12% optimized", icon: <path d="M8 2v6h8V2" /> },
    { title: "Soil Health", value: "Good", info: "pH 6.8", icon: <path d="M4 12l6 6 12-12" /> },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default StatsRow;
