import React from "react";
import WeatherCard from "./WeatherCard";
import ForecastCard from "./ForecastCard";
import TipCard from "./TipCard";
import RecentActivityCard from "./RecentActivityCard";

const Sidebar = () => (
  <aside className="space-y-6">
    <WeatherCard />
    <ForecastCard />
    <TipCard />
    <RecentActivityCard />
  </aside>
);

export default Sidebar;
