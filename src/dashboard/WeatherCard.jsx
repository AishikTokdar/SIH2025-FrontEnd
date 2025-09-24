import React from "react";

const WeatherCard = () => (
  <div className="bg-white p-4 rounded-lg shadow-md">
    <h3 className="font-semibold text-gray-800 mb-2">Today's Weather</h3>
    <p className="text-gray-700 text-lg">28°C, Partly Cloudy</p>
    <p className="text-gray-500 text-sm">Humidity: 65%, Rain: 10%, Wind: 15 km/h, Feels like: 27°C</p>
  </div>
);

export default WeatherCard;
