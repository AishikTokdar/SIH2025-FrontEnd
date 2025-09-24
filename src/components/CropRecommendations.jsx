import { useState, useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const CropRecommendations = () => {
  const { t } = useContext(LanguageContext);

  // State to hold the primary form input values
  const [formData, setFormData] = useState({
    N: 104,
    P: 18,
    K: 30,
    temperature: 23.6,
    humidity: 60.3,
    ph: 6.7,
    rainfall: 140.9,
  });

  // State for the 'k' parameter (number of recommendations)
  const [kValue, setKValue] = useState(3);

  // State for loading, API response, and errors
  const [recommendations, setRecommendations] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // A list of form fields to easily render them using translations
  const formFields = [
    { name: "N", label: t.formFields.N, unit: t.units.N },
    { name: "P", label: t.formFields.P, unit: t.units.P },
    { name: "K", label: t.formFields.K, unit: t.units.K },
    { name: "temperature", label: t.formFields.temperature, unit: t.units.temperature },
    { name: "humidity", label: t.formFields.humidity, unit: t.units.humidity },
    { name: "ph", label: t.formFields.ph, unit: t.units.ph },
    { name: "rainfall", label: t.formFields.rainfall, unit: t.units.rainfall },
  ];

  // Handle changes in the main form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: parseFloat(value), // Ensure value is a number
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setRecommendations(null);

    // Construct the URL with the 'k' query parameter
    const apiUrl = `https://agri-ml-esmq.onrender.com/recommend_crop?k=${kValue}`;

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setRecommendations(data);
    } catch (err) {
      console.error("Failed to fetch recommendations:", err);
      setError(t.errorFetching);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to format the string with the k value
  const formatString = (str, k) => {
    return str.replace("{k}", k);
  };

  return (
    <div className="bg-gray-100 text-gray-900 min-h-screen p-4 sm:p-8 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-center mb-8 text-blue-600">
          {t.cropRecommenderTitle}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 sm:p-10 rounded-2xl shadow-xl border border-gray-200"
        >
          {/* Grid layout for form fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {formFields.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className="block mb-2 text-sm font-medium text-gray-700"
                >
                  {field.label}{" "}
                  <span className="text-gray-500">{field.unit}</span>
                </label>
                <input
                  type="number"
                  id={field.name}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  step="any"
                  className="w-full p-3 rounded-lg bg-gray-200 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                  required
                />
              </div>
            ))}

            {/* Input for 'k' value */}
            <div className="lg:col-span-3">
              <label
                htmlFor="kValue"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                {t.numberOfRecommendations}
              </label>
              <input
                type="number"
                id="kValue"
                name="kValue"
                value={kValue}
                onChange={(e) => setKValue(parseInt(e.target.value, 10))}
                min="1"
                max="10"
                className="w-full p-3 rounded-lg bg-gray-200 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-6 rounded-lg font-semibold text-lg transition duration-300 shadow-md ${
                isLoading
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-105"
              }`}
            >
              {isLoading ? t.analyzingText : t.recommendCropsButton}
            </button>
          </div>
        </form>

        {/* Display Area for Results or Errors */}
        <div className="mt-8 text-center">
          {error && (
            <p className="mt-6 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg">
              {error}
            </p>
          )}

          {recommendations && (
            <div className="mt-6 p-6 bg-white border border-blue-300 rounded-lg shadow-lg animate-fade-in">
              <h2 className="text-2xl font-semibold text-blue-600 mb-4">
                {formatString(t.topCropRecommendations, recommendations.top_crops.length)}
              </h2>
              <ul className="space-y-3 text-left">
                {recommendations.top_crops.map((item, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-gray-200 p-4 rounded-lg"
                  >
                    <span className="text-lg font-bold text-gray-900">
                      {item.crop}
                    </span>
                    <span className="text-md font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                      {item.probability.toFixed(2)}% {t.probabilityMatch}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropRecommendations;
