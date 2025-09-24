import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Highlights from "./components/Highlights";
import FeaturesGrid from "./components/FeaturesGrid";
import Dashboard from "./components/Dashboard";
import YieldPrediction from "./components/YieldPrediction";
import CropRecommendations from "./components/CropRecommendations";
import Contact from "./components/Contact";

// Home page component (inline)
const Home = () => (
  <>
    <HeroSection />
    <Highlights />
    <FeaturesGrid />
  </>
);

const App = () => {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/yield-prediction" element={<YieldPrediction />} />
              <Route path="/crop-recommendations" element={<CropRecommendations />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
};


export default App;