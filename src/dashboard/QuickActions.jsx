import React from "react";
import ActionCard from "./ActionCard";

const QuickActions = () => {
  const actions = [
    { title: "Predict Crop Yield", description: "Analyze your crops and forecast yield.", icon: <path d="M12 2L2 7l10 5 10-5-10-5z" /> },
    { title: "Get Crop Recommendations", description: "Receive suitable crop suggestions.", icon: <path d="M6 2v16h12V2z" /> },
    { title: "Irrigation & Fertilizer Advice", description: "Optimize your water and fertilizer usage.", icon: <path d="M4 12l6 6 12-12" /> },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {actions.map((action, index) => (
        <ActionCard key={index} {...action} />
      ))}
    </div>
  );
};

export default QuickActions;
