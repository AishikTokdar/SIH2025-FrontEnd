import React from "react";

const ForecastCard = () => {
  const forecast = [
    { day: "Today", temp: "28°C" },
    { day: "Tomorrow", temp: "30°C" },
    { day: "Thu", temp: "27°C" },
    { day: "Fri", temp: "26°C" },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-semibold text-gray-800 mb-2">4-Day Forecast</h3>
      <div className="grid grid-cols-4 text-center">
        {forecast.map((f, i) => (
          <div key={i}>
            <p className="text-gray-500 text-sm">{f.day}</p>
            <p className="text-gray-700 font-semibold">{f.temp}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastCard;
