import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const Footer = () => {
  const { t } = useContext(LanguageContext);

  return (
    <footer className="bg-gray-800 text-gray-300 py-12 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-xl font-bold text-white mb-4">{t.footerBrand}</h3>
          <p className="text-gray-400">{t.footerDesc}</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">{t.footerQuickLinks}</h4>
          <ul className="space-y-2">
            <li><a href="#features" className="hover:text-white transition-colors">{t.footerFeatures}</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">{t.footerAbout}</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">{t.footerContact}</a></li>
            <li><a href="#" className="hover:text-white transition-colors">{t.footerPricing}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">{t.footerConnect}</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">{t.footerLinkedIn}</a></li>
            <li><a href="#" className="hover:text-white transition-colors">{t.footerTwitter}</a></li>
            <li><a href="#" className="hover:text-white transition-colors">{t.footerFacebook}</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-500">
        &copy; 2025 {t.footerBrand}. {t.footerCopyright}
      </div>
    </footer>
  );
};

export default Footer;
