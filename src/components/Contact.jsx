import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const Contact = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6">{t.contactTitle}</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600">{t.contactSubtitle}</p>
      </div>
    </div>
  );
};

export default Contact;
