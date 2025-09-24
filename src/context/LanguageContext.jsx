import React, { createContext, useContext, useState } from "react";

// Language Context and Provider
export const LanguageContext = createContext();

const translations = {
  en: {
    featuresSection: "Platform Features",
    featuresSubtitle: "Explore the AI-powered tools to optimize your farming practices.",
    yieldPrediction: "Yield Prediction",

    // Common
    home: "Home",
    dashboard: "Dashboard",
    yieldPrediction: "Yield Prediction",
    cropRecommendations: "Crop Recommendations",
    contact: "Contact",
    getStarted: "Get Started",
    welcome: "Welcome Back, Farmer!",
    subtitle: "Here's your farming dashboard overview for today",

    welcome: "Welcome Back, Farmer!",
    subtitle: "Here's your farming dashboard overview for today",
    quickActionsTitle: "Quick Actions",
    predictYieldTitle: "Predict Crop Yield",
    predictYieldDesc: "Upload data or enter manually to predict crop yields",
    cropRecommendationsTitle: "Get Crop Recommendations",
    cropRecommendationsDesc: "Get AI-powered crop recommendations for your conditions",
    todaysWeatherTitle: "Today's Weather",
    forecastTitle: "4-Day Forecast",
    farmingTip: "Farming Tip",
    farmingTipText: "Good conditions for irrigation today. Consider watering crops in the evening to minimize evaporation.",
    recentActivityTitle: "Recent Activity",
    getStarted: "Get Started",

    // Hero Section
    heroTitle: "Revolutionizing Agriculture with AI",
    heroSubtitle: "Unlock your farm's full potential with intelligent crop advisory, powered by advanced AI and real-time data analysis.",
    startTrial: "Start Your Free Trial",
    learnMore: "Learn More",

    // Highlights
    keyBenefits: "Key Benefits",
    increasedYieldsTitle: "Increased Yields",
    increasedYieldsDesc: "Optimize your growing conditions with data-driven insights to boost crop productivity significantly.",
    reducedCostsTitle: "Reduced Costs",
    reducedCostsDesc: "Minimize waste and resource usage with precise recommendations for water, fertilizer, and pesticides.",
    sustainableFarmingTitle: "Sustainable Farming",
    sustainableFarmingDesc: "Make environmentally conscious decisions that improve your soil health and long-term farm viability.",

    // Footer
    footerBrand: "Crop.AI",
    footerDesc: "Intelligent solutions for a smarter, more sustainable agricultural future.",
    footerQuickLinks: "Quick Links",
    footerFeatures: "Features",
    footerAbout: "About Us",
    footerContact: "Contact",
    footerPricing: "Pricing",
    footerConnect: "Connect",
    footerLinkedIn: "LinkedIn",
    footerTwitter: "Twitter",
    footerFacebook: "Facebook",
    footerCopyright: "All rights reserved.",

    // Dashboard Sections
    quickActionsTitle: "Quick Actions",
    predictYieldTitle: "Predict Crop Yield",
    predictYieldDesc: "Upload data or enter manually to predict crop yields",
    cropRecommendationsTitle: "Get Crop Recommendations",
    cropRecommendationsDesc: "Get AI-powered crop recommendations for your conditions",
    todaysWeatherTitle: "Today's Weather",
    forecastTitle: "4-Day Forecast",
    farmingTip: "Farming Tip",
    farmingTipText: "Good conditions for irrigation today. Consider watering crops in the evening to minimize evaporation.",
    recentActivityTitle: "Recent Activity",

    // Contact
    contactTitle: "Contact Us",
    contactSubtitle: "Get in touch with our team",

    // Crop Recommendations Section
    cropRecommenderTitle: "🌱 Crop Recommender",
    numberOfRecommendations: "Number of Recommendations (k)",
    recommendCropsButton: "Recommend Crops",
    analyzingText: "🧐 Analyzing...",
    topCropRecommendations: "Top {k} Crop Recommendations",
    probabilityMatch: "Match",
    errorFetching: "Failed to get recommendations. Please check your inputs and try again.",
    formFields: {
      N: "Nitrogen (N)",
      P: "Phosphorus (P)",
      K: "Potassium (K)",
      temperature: "Temperature",
      humidity: "Humidity",
      ph: "Soil pH",
      rainfall: "Rainfall",
    },
    units: {
      N: "kg/ha",
      P: "kg/ha",
      K: "kg/ha",
      temperature: "°C",
      humidity: "%",
      ph: "",
      rainfall: "mm",
    },

    // Yield Prediction Section
    yieldPredictorTitle: "🌾 Crop Yield Predictor",
    predictYieldButton: "Predict Yield",
    predictingText: "🧠 Predicting...",
    predictionResult: "Prediction Result",
    yieldUnit: "t/ha",
    errorPrediction: "Failed to get a prediction. Please check your inputs and try again.",
    yieldFormFields: {
      N: "Nitrogen (N)",
      P: "Phosphorus (P)",
      K: "Potassium (K)",
      temperature: "Temperature",
      humidity: "Humidity",
      ph: "Soil pH",
      rainfall: "Rainfall",
      Soil_OC: "Soil Organic Carbon",
      Fertilizer_kg_ha: "Fertilizer",
      Pest_Index: "Pest Index",
      Irrigation_mm: "Irrigation",
    },
    yieldUnits: {
      N: "kg/ha",
      P: "kg/ha",
      K: "kg/ha",
      temperature: "°C",
      humidity: "%",
      ph: "",
      rainfall: "mm",
      Soil_OC: "%",
      Fertilizer_kg_ha: "kg/ha",
      Pest_Index: "",
      Irrigation_mm: "mm",
    },
  },
  hi: {
    featuresSection: "प्लेटफ़ॉर्म विशेषताएँ",
    featuresSubtitle: "कृषि प्रथाओं को अनुकूलित करने के लिए AI-चालित टूल देखें।",
    yieldPrediction: "उत्पादन भविष्यवाणी",

     welcome: "वापस स्वागत है, किसान!",
    subtitle: "आज के लिए आपके कृषि डैशबोर्ड का अवलोकन यहाँ है",
    quickActionsTitle: "त्वरित क्रियाएँ",
    predictYieldTitle: "उत्पादन भविष्यवाणी करें",
    predictYieldDesc: "फसल उत्पादन का अनुमान लगाने के लिए डेटा अपलोड करें या मैन्युअल रूप से दर्ज करें",
    cropRecommendationsTitle: "फसल सुझाव प्राप्त करें",
    cropRecommendationsDesc: "अपने परिस्थितियों के लिए AI-संचालित फसल सुझाव प्राप्त करें",
    todaysWeatherTitle: "आज का मौसम",
    forecastTitle: "4-दिन पूर्वानुमान",
    farmingTip: "कृषि सुझाव",
    farmingTipText: "आज सिंचाई के लिए अच्छे हालात हैं। वाष्पीभवन कम करने के लिए शाम को फसलों को पानी दें।",
    recentActivityTitle: "हाल की गतिविधियाँ",
    getStarted: "शुरू करें",

    home: "होम",
    dashboard: "डैशबोर्ड",
    yieldPrediction: "उत्पादन भविष्यवाणी",
    cropRecommendations: "फसल सुझाव",
    contact: "संपर्क",
    getStarted: "शुरू करें",
    welcome: "वापस स्वागत है, किसान!",
    subtitle: "आज के लिए आपके कृषि डैशबोर्ड का अवलोकन यहाँ है",

    // Hero Section
    heroTitle: "कृषि में क्रांति ला रहा है AI",
    heroSubtitle: "उन्नत एआई और वास्तविक समय डेटा विश्लेषण द्वारा संचालित, अपने खेत की पूरी क्षमता को अनलॉक करें।",
    startTrial: "मुफ़्त परीक्षण शुरू करें",
    learnMore: "और जानें",

    // Highlights
    keyBenefits: "मुख्य लाभ",
    increasedYieldsTitle: "उत्पादन में वृद्धि",
    increasedYieldsDesc: "डेटा-आधारित अंतर्दृष्टियों के साथ अपनी फसल की उत्पादकता को उल्लेखनीय रूप से बढ़ाएं।",
    reducedCostsTitle: "लागत में कमी",
    reducedCostsDesc: "पानी, उर्वरक और कीटनाशकों के लिए सटीक सुझावों के साथ अपव्यय और संसाधनों के उपयोग को न्यूनतम करें।",
    sustainableFarmingTitle: "सतत कृषि",
    sustainableFarmingDesc: "पर्यावरण के अनुकूल निर्णय लें जो आपकी मिट्टी के स्वास्थ्य और दीर्घकालिक खेती की स्थिरता को बढ़ावा दें।",

    // Dashboard Sections
    quickActionsTitle: "त्वरित क्रियाएँ",
    predictYieldTitle: "उत्पादन भविष्यवाणी करें",
    predictYieldDesc: "फसल उत्पादन का अनुमान लगाने के लिए डेटा अपलोड करें या मैन्युअल रूप से दर्ज करें",
    cropRecommendationsTitle: "फसल सुझाव प्राप्त करें",
    cropRecommendationsDesc: "अपने परिस्थितियों के लिए AI-संचालित फसल सुझाव प्राप्त करें",
    todaysWeatherTitle: "आज का मौसम",
    forecastTitle: "4-दिन पूर्वानुमान",
    farmingTip: "कृषि सुझाव",
    farmingTipText: "आज सिंचाई के लिए अच्छे हालात हैं। वाष्पीभवन कम करने के लिए शाम को फसलों को पानी दें।",
    recentActivityTitle: "हाल की गतिविधियाँ",

    // Footer
    footerBrand: "Crop.AI",
    footerDesc: "स्मार्ट और अधिक टिकाऊ कृषि भविष्य के लिए बुद्धिमान समाधान।",
    footerQuickLinks: "त्वरित लिंक",
    footerFeatures: "विशेषताएँ",
    footerAbout: "हमारे बारे में",
    footerContact: "संपर्क",
    footerPricing: "मूल्य निर्धारण",
    footerConnect: "जुड़ें",
    footerLinkedIn: "LinkedIn",
    footerTwitter: "Twitter",
    footerFacebook: "Facebook",
    footerCopyright: "सर्वाधिकार सुरक्षित।",

    contactTitle: "संपर्क करें",
    contactSubtitle: "हमारी टीम से संपर्क करें",

    // Crop Recommendations Section
    cropRecommenderTitle: "🌱 फसल सिफारिशकर्ता",
    numberOfRecommendations: "सिफारिशों की संख्या (k)",
    recommendCropsButton: "फसल सुझाएँ",
    analyzingText: "🧐 विश्लेषण कर रहे हैं...",
    topCropRecommendations: "शीर्ष {k} फसल सुझाव",
    probabilityMatch: "मिलान",
    errorFetching: "सिफारिशें प्राप्त करने में विफल। कृपया अपने इनपुट जांचें और पुनः प्रयास करें।",
    formFields: {
      N: "नाइट्रोजन (N)",
      P: "फॉस्फोरस (P)",
      K: "पोटैशियम (K)",
      temperature: "तापमान",
      humidity: "आर्द्रता",
      ph: "मृदा pH",
      rainfall: "वर्षा",
    },
    units: {
      N: "किग्रा/हेक्टेयर",
      P: "किग्रा/हेक्टेयर",
      K: "किग्रा/हेक्टेयर",
      temperature: "°C",
      humidity: "%",
      ph: "",
      rainfall: "मिमी",
    },

    // Yield Prediction Section
    yieldPredictorTitle: "🌾 फसल उत्पादन भविष्यवाणी",
    predictYieldButton: "उत्पादन का अनुमान लगाएं",
    predictingText: "🧠 अनुमान लगा रहे हैं...",
    predictionResult: "भविष्यवाणी परिणाम",
    yieldUnit: "टन/हेक्टेयर",
    errorPrediction: "भविष्यवाणी प्राप्त करने में विफल। कृपया अपने इनपुट जांचें और पुनः प्रयास करें।",
    yieldFormFields: {
      N: "नाइट्रोजन (N)",
      P: "फॉस्फोरस (P)",
      K: "पोटैशियम (K)",
      temperature: "तापमान",
      humidity: "आर्द्रता",
      ph: "मृदा pH",
      rainfall: "वर्षा",
      Soil_OC: "मृदा कार्बनिक कार्बन",
      Fertilizer_kg_ha: "उर्वरक",
      Pest_Index: "कीट सूचकांक",
      Irrigation_mm: "सिंचाई",
    },
    yieldUnits: {
      N: "किग्रा/हेक्टेयर",
      P: "किग्रा/हेक्टेयर",
      K: "किग्रा/हेक्टेयर",
      temperature: "°C",
      humidity: "%",
      ph: "",
      rainfall: "मिमी",
      Soil_OC: "%",
      Fertilizer_kg_ha: "किग्रा/हेक्टेयर",
      Pest_Index: "",
      Irrigation_mm: "मिमी",
    },
  },
  bn: {
    featuresSection: "প্ল্যাটফর্ম বৈশিষ্ট্য",
    featuresSubtitle: "কৃষি প্রথা অপ্টিমাইজ করার জন্য AI-চালিত সরঞ্জাম অন্বেষণ করুন।",
    yieldPrediction: "ফসল উৎপাদনের পূর্বাভাস",

    home: "হোম",
    dashboard: "ড্যাশবোর্ড",
    yieldPrediction: "ফসল উৎপাদনের পূর্বাভাস",
    cropRecommendations: "ফসলের পরামর্শ",
    contact: "যোগাযোগ",
    getStarted: "শুরু করুন",
    welcome: "ফিরে আসার জন্য স্বাগতম, কৃষক!",
    subtitle: "আজকের জন্য আপনার কৃষি ড্যাশবোর্ডের ওভারভিউ এখানে রয়েছে",

    // Hero Section
    heroTitle: "কৃত্রিম বুদ্ধিমত্তার মাধ্যমে কৃষিতে বিপ্লব",
    heroSubtitle: "উন্নত এআই এবং রিয়েল-টাইম ডেটা বিশ্লেষণের সাহায্যে আপনার খামারের সম্পূর্ণ সম্ভাবনা উন্মুক্ত করুন।",
    startTrial: "ফ্রি ট্রায়াল শুরু করুন",
    learnMore: "আরও জানুন",

    // Highlights
    keyBenefits: "মূল সুবিধাসমূহ",
    increasedYieldsTitle: "ফসল উৎপাদন বৃদ্ধি",
    increasedYieldsDesc: "ডেটা-চালিত অন্তর্দৃষ্টির মাধ্যমে আপনার ফসলের উৎপাদনশীলতা উল্লেখযোগ্যভাবে বাড়ান।",
    reducedCostsTitle: "খরচ হ্রাস",
    reducedCostsDesc: "পানি, সার এবং কীটনাশকের জন্য সুনির্দিষ্ট সুপারিশের মাধ্যমে অপচয় ও সম্পদের ব্যবহার কমান।",
    sustainableFarmingTitle: "টেকসই কৃষি",
    sustainableFarmingDesc: "এমন পরিবেশ-বান্ধব সিদ্ধান্ত নিন যা আপনার মাটির স্বাস্থ্য উন্নত করে এবং দীর্ঘমেয়াদে খামারের স্থায়িত্ব নিশ্চিত করে।",

    // Dashboard Sections
    quickActionsTitle: "দ্রুত কর্ম",
    predictYieldTitle: "ফসলের পূর্বাভাস",
    predictYieldDesc: "ফসলের উৎপাদন পূর্বাভাসের জন্য ডেটা আপলোড করুন বা ম্যানুয়ালি লিখুন",
    cropRecommendationsTitle: "ফসলের পরামর্শ পান",
    cropRecommendationsDesc: "আপনার অবস্থার জন্য AI-চালিত ফসলের পরামর্শ পান",
    todaysWeatherTitle: "আজকের আবহাওয়া",
    forecastTitle: "৪-দিনের পূর্বাভাস",
    farmingTip: "কৃষি টিপস",
    farmingTipText: "আজ সেচের জন্য ভাল পরিস্থিতি। বাষ্পীভবন কমাতে সন্ধ্যায় ফসলের পানি দিন।",
    recentActivityTitle: "সাম্প্রতিক কার্যক্রম",

    // Footer
    footerBrand: "Crop.AI",
    footerDesc: "স্মার্ট এবং টেকসই কৃষি ভবিষ্যতের জন্য বুদ্ধিমান সমাধান।",
    footerQuickLinks: "দ্রুত লিঙ্ক",
    footerFeatures: "বৈশিষ্ট্যসমূহ",
    footerAbout: "আমাদের সম্পর্কে",
    footerContact: "যোগাযোগ",
    footerPricing: "মূল্য নির্ধারণ",
    footerConnect: "যোগাযোগ করুন",
    footerLinkedIn: "LinkedIn",
    footerTwitter: "Twitter",
    footerFacebook: "Facebook",
    footerCopyright: "সর্বস্বত্ব সংরক্ষিত।",

    contactTitle: "যোগাযোগ করুন",
    contactSubtitle: "আমাদের দলের সাথে যোগাযোগ করুন",

    welcome: "ফিরে আসার জন্য স্বাগতম, কৃষক!",
    subtitle: "আজকের জন্য আপনার কৃষি ড্যাশবোর্ডের ওভারভিউ এখানে রয়েছে",
    quickActionsTitle: "দ্রুত কর্ম",
    predictYieldTitle: "ফসলের পূর্বাভাস",
    predictYieldDesc: "ফসলের উৎপাদন পূর্বাভাসের জন্য ডেটা আপলোড করুন বা ম্যানুয়ালি লিখুন",
    cropRecommendationsTitle: "ফসলের পরামর্শ পান",
    cropRecommendationsDesc: "আপনার অবস্থার জন্য AI-চালিত ফসলের পরামর্শ পান",
    todaysWeatherTitle: "আজকের আবহাওয়া",
    forecastTitle: "৪-দিনের পূর্বাভাস",
    farmingTip: "কৃষি টিপস",
    farmingTipText: "আজ সেচের জন্য ভাল পরিস্থিতি। বাষ্পীভবন কমাতে সন্ধ্যায় ফসলের পানি দিন।",
    recentActivityTitle: "সাম্প্রতিক কার্যক্রম",
    getStarted: "শুরু করুন",

    // Crop Recommendations Section
    cropRecommenderTitle: "🌱 ফসল সুপারিশকারী",
    numberOfRecommendations: "সুপারিশের সংখ্যা (k)",
    recommendCropsButton: "ফসল সুপারিশ করুন",
    analyzingText: "🧐 বিশ্লেষণ করা হচ্ছে...",
    topCropRecommendations: "শীর্ষ {k} ফসলের সুপারিশ",
    probabilityMatch: "মিল",
    errorFetching: "সুপারিশগুলি পাওয়া যায়নি। অনুগ্রহ করে আপনার ইনপুট পরীক্ষা করুন এবং পুনরায় চেষ্টা করুন।",
    formFields: {
      N: "নাইট্রোজেন (N)",
      P: "ফসফরাস (P)",
      K: "পটাশিয়াম (K)",
      temperature: "তাপমাত্রা",
      humidity: "আর্দ্রতা",
      ph: "মাটি pH",
      rainfall: "বৃষ্টি",
    },
    units: {
      N: "কেজি/হেক্টর",
      P: "কেজি/হেক্টর",
      K: "কেজি/হেক্টর",
      temperature: "°C",
      humidity: "%",
      ph: "",
      rainfall: "মিমি",
    },

    // Yield Prediction Section
    yieldPredictorTitle: "🌾 ফসল উৎপাদনের পূর্বাভাস",
    predictYieldButton: "উৎপাদন পূর্বাভাস করুন",
    predictingText: "🧠 পূর্বাভাস করা হচ্ছে...",
    predictionResult: "পূর্বাভাসের ফলাফল",
    yieldUnit: "টন/হেক্টর",
    errorPrediction: "পূর্বাভাস পাওয়া যায়নি। অনুগ্রহ করে আপনার ইনপুট পরীক্ষা করুন এবং পুনরায় চেষ্টা করুন।",
    yieldFormFields: {
      N: "নাইট্রোজেন (N)",
      P: "ফসফরাস (P)",
      K: "পটাশিয়াম (K)",
      temperature: "তাপমাত্রা",
      humidity: "আর্দ্রতা",
      ph: "মাটি pH",
      rainfall: "বৃষ্টিপাত",
      Soil_OC: "মাটির জৈব কার্বন",
      Fertilizer_kg_ha: "সার",
      Pest_Index: "কীট সূচক",
      Irrigation_mm: "সেচ",
    },
    yieldUnits: {
      N: "কেজি/হেক্টর",
      P: "কেজি/হেক্টর",
      K: "কেজি/হেক্টর",
      temperature: "°C",
      humidity: "%",
      ph: "",
      rainfall: "মিমি",
      Soil_OC: "%",
      Fertilizer_kg_ha: "কেজি/হেক্টর",
      Pest_Index: "",
      Irrigation_mm: "মিমি",
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = (lang) => {
    if (translations[lang]) {
      setLanguage(lang);
    } else {
      console.error(`Language '${lang}' not supported.`);
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        t: translations[language],
        availableLanguages: Object.keys(translations),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// Feature Item Component
const FeatureItem = ({ title, description, iconPath }) => {
  return (
    <div className="flex flex-col items-center text-center p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          {iconPath}
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

// Features Grid Component
const FeaturesGrid = () => {
  const features = [
    {
      title: 'Pest & Disease Detection',
      description: 'Quickly identify crop threats with our AI-powered image analysis.',
      iconPath: <path d="M18 10h-2M6 10h-2m10 0a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2z" />
    },
    {
      title: 'Watering Schedules',
      description: 'Get precise, personalized irrigation plans based on weather and soil data.',
      iconPath: <path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4" />
    },
    {
      title: 'Nutrient Analysis',
      description: 'Receive real-time recommendations for optimal fertilization and soil health.',
      iconPath: <path d="M12 22a7 7 0 0 0 7-7c0-1.85-1-3.64-3-5.24a5.9 5.9 0 0 1-4-5.26 6 6 0 0 0-6 6c0 1.85 1 3.64 3 5.24a5.9 5.9 0 0 1 4 5.26z" />
    },
    {
      title: 'Weather Forecast',
      description: 'Stay ahead of the curve with hyper-local weather predictions for your farm.',
      iconPath: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
    },
    {
      title: 'Yield Prediction',
      description: 'Forecast your harvest size with high accuracy using historical data and AI models.',
      iconPath: <path d="M12 22a7 7 0 0 0 7-7c0-1.85-1-3.64-3-5.24a5.9 5.9 0 0 1-4-5.26 6 6 0 0 0-6 6c0 1.85 1 3.64 3 5.24a5.9 5.9 0 0 1 4 5.26z" />
    },
    {
      title: 'Market Insights',
      description: 'Get personalized market trends to maximize your profit on every harvest.',
      iconPath: <path d="M18 10h-2m-8 0H4m10 0a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2z" />
    }
  ];

  return (
    <section id="features" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
          Platform Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureItem
              key={index}
              title={feature.title}
              description={feature.description}
              iconPath={feature.iconPath}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Main App Component
const App = () => {
  return (
    <LanguageProvider>
      <div className="font-sans antialiased text-gray-800">
        <FeaturesGrid />
      </div>
    </LanguageProvider>
  );
};

export default App;
