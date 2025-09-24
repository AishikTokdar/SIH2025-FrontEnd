import React from "react";
import WelcomeBanner from "./WelcomeBanner";
import StatsRow from "./StatsRow";
import QuickActions from "./QuickActions";
import Sidebar from "./Sidebar";
import FooterNote from "../components/FooterNote";

const MainDashboard = () => (
  <div className="pt-24 px-4 container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
    <div className="lg:col-span-3 space-y-6">
      <WelcomeBanner />
      <StatsRow />
      <QuickActions />
    </div>
    <Sidebar />
    <FooterNote />
  </div>
);

export default MainDashboard;
