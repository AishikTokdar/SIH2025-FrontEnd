import { useState, useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const YieldPrediction = () => {
  const { t } = useContext(LanguageContext);

  // State to hold all form input values
  const [formData, setFormData] = useState({
    N: 90,
    P: 42,
    K: 43,
    temperature: 20.87,
    humidity: 82.0,
    ph: 6.5,
    rainfall: 202.9,
    Soil_OC: 0.75,
    Fertilizer_kg_ha: 100,
    Pest_Index: 10,
    Irrigation_mm: 50,
  });

  // State for loading, API response, and errors
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // A list of form fields to easily render them using translations
  const formFields = [
    { name: "N", label: t.yieldFormFields.N, unit: t.yieldUnits.N },
    { name: "P", label: t.yieldFormFields.P, unit: t.yieldUnits.P },
    { name: "K", label: t.yieldFormFields.K, unit: t.yieldUnits.K },
    { name: "temperature", label: t.yieldFormFields.temperature, unit: t.yieldUnits.temperature },
    { name: "humidity", label: t.yieldFormFields.humidity, unit: t.yieldUnits.humidity },
    { name: "ph", label: t.yieldFormFields.ph, unit: t.yieldUnits.ph },
    { name: "rainfall", label: t.yieldFormFields.rainfall, unit: t.yieldUnits.rainfall },
    { name: "Soil_OC", label: t.yieldFormFields.Soil_OC, unit: t.yieldUnits.Soil_OC },
    { name: "Fertilizer_kg_ha", label: t.yieldFormFields.Fertilizer_kg_ha, unit: t.yieldUnits.Fertilizer_kg_ha },
    { name: "Pest_Index", label: t.yieldFormFields.Pest_Index, unit: t.yieldUnits.Pest_Index },
    { name: "Irrigation_mm", label: t.yieldFormFields.Irrigation_mm, unit: t.yieldUnits.Irrigation_mm },
  ];

  // Handle changes in form inputs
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
    setPrediction(null);

    try {
      const response = await fetch(
        "https://agri-ml-esmq.onrender.com/predict_yield", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setPrediction(data);
    } catch (err) {
      console.error("Failed to fetch prediction:", err);
      setError(t.errorPrediction);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 text-gray-900 min-h-screen p-4 sm:p-8 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-center mb-8 text-green-600">
          {t.yieldPredictorTitle}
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
                  step="any" // Allow decimal values
                  className="w-full p-3 rounded-lg bg-gray-200 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600 transition"
                  required
                />
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-6 rounded-lg font-semibold text-lg transition duration-300 shadow-md ${
                isLoading
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 text-white transform hover:scale-105"
              }`}
            >
              {isLoading ? t.predictingText : t.predictYieldButton}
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

          {prediction && (
            <div className="mt-6 p-6 bg-white border border-green-300 rounded-lg shadow-lg animate-fade-in">
              <h2 className="text-2xl font-semibold text-green-600 mb-2">
                {t.predictionResult}
              </h2>
              <p className="text-4xl font-bold text-gray-900">
                {prediction.predicted_yield_t_ha.toFixed(2)}{" "}
                <span className="text-lg font-normal text-gray-500">{t.yieldUnit}</span>
              </p>
              <p className="text-sm text-gray-500 mt-2">
                {new Date(prediction.timestamp).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default YieldPrediction;