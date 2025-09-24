import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import PlaceholderIcon from "../assets/placeholderIcon";
import { LanguageContext } from "../context/LanguageContext";

const Header = () => {
  const { language, toggleLanguage, t } = useContext(LanguageContext);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#1f2a38] backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="p-1 rounded-full bg-green-500">
            <PlaceholderIcon path={<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />} />
          </div>
          <span className="text-xl font-bold text-green-400">Crop.AI</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-8 text-gray-200 font-medium">
          <Link to="/" className="hover:text-green-400 transition-colors">{t.home}</Link>
          <Link to="/dashboard" className="hover:text-green-400 transition-colors">{t.dashboard}</Link>
          <Link to="/yield-prediction" className="hover:text-green-400 transition-colors">{t.yieldPrediction}</Link>
          <Link to="/crop-recommendations" className="hover:text-green-400 transition-colors">{t.cropRecommendations}</Link>
          <Link to="/contact" className="hover:text-green-400 transition-colors">{t.contact}</Link>
        </nav>

        {/* Right Section */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className="flex items-center space-x-2 px-3 py-2 bg-[#2a3646] text-gray-200 rounded-full hover:bg-[#344258] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span className="text-sm font-medium">
                {language === "en" ? "EN" : language === "hi" ? "हिं" : "বা"}
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isLanguageDropdownOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-[#1f2a38] rounded-lg shadow-lg border border-gray-700 py-1 z-50">
                {/* English */}
                <button
                  onClick={() => { toggleLanguage("en"); setIsLanguageDropdownOpen(false); }}
                  className={`w-full px-4 py-2 text-left hover:bg-[#2a3646] transition-colors flex items-center space-x-2 ${
                    language === "en" ? "bg-green-900 text-green-400" : "text-gray-200"
                  }`}
                >
                  <span>🇺🇸</span>
                  <span>English</span>
                </button>

                {/* Hindi */}
                <button
                  onClick={() => { toggleLanguage("hi"); setIsLanguageDropdownOpen(false); }}
                  className={`w-full px-4 py-2 text-left hover:bg-[#2a3646] transition-colors flex items-center space-x-2 ${
                    language === "hi" ? "bg-green-900 text-green-400" : "text-gray-200"
                  }`}
                >
                  <span>🇮🇳</span>
                  <span>हिंदी</span>
                </button>

                {/* Bengali */}
                <button
                  onClick={() => { toggleLanguage("bn"); setIsLanguageDropdownOpen(false); }}
                  className={`w-full px-4 py-2 text-left hover:bg-[#2a3646] transition-colors flex items-center space-x-2 ${
                    language === "bn" ? "bg-green-900 text-green-400" : "text-gray-200"
                  }`}
                >
                  <span>🇧🇩</span>
                  <span>বাংলা</span>
                </button>
              </div>
            )}
          </div>

          {/* CTA Button */}
          <button className="px-6 py-2 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors shadow-lg">
            {t.getStarted}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 rounded-md hover:bg-[#2a3646] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
