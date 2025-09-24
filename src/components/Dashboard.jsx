// Dashboard.jsx
import React from 'react';
import { Link } from "react-router-dom";


const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* First Dashboard View */}
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back, Farmer!</h1>
          <p className="text-gray-600">Here's your farming dashboard overview for today</p>
        </header>

        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Predict Crop Yield Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Predict Crop Yield</h3>
              <p className="text-gray-600 mb-4">Upload data or enter manually to predict crop yields</p>
              <Link to="/yield-prediction">
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition duration-200">
                Get Started
              </button>
              </Link>
            </div>

            {/* Get Crop Recommendations Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Get Crop Recommendations</h3>
              <p className="text-gray-600 mb-4">Get AI-powered crop recommendations for your conditions</p>
              <Link to="/crop-recommendations">
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition duration-200">
                    Get Started
                </button>
                </Link>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Weather */}
          <section className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Today's Weather</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-2 rounded hover:bg-gray-50">
                <span className="text-2xl">☀️</span>
                <div>
                  <div className="font-medium">34°C</div>
                  <div className="text-sm text-gray-600">Partly Cloudy</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded bg-green-50">
                <span className="text-2xl">💧</span>
                <div className="font-medium">Humidity: 65%</div>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded hover:bg-gray-50">
                <span className="text-2xl">💨</span>
                <div className="font-medium">Wind: 12 km/h</div>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded bg-green-50">
                <span className="text-2xl">🌧️</span>
                <div className="font-medium">Rain: 5.2 mm</div>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded hover:bg-gray-50">
                <span className="text-2xl">🌡️</span>
                <div className="font-medium">Feels: 37°C</div>
              </div>
            </div>
          </section>

          {/* 4-Day Forecast */}
          <section className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">4-Day Forecast</h3>
            <div className="grid grid-cols-4 gap-2 mb-4">
              <div className="text-center">
                <div className="font-bold text-gray-800">Today</div>
                <div className="text-2xl font-bold text-blue-600">34°</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-gray-800">Tomorrow</div>
                <div className="text-2xl font-bold text-orange-600">32°</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-gray-800">Fri</div>
                <div className="text-2xl font-bold text-blue-600">36°</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-gray-800">Sat</div>
                <div className="text-2xl font-bold text-orange-600">30°</div>
              </div>
            </div>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Farming Tip:</span> Good conditions for irrigation today. Consider watering crops in the evening to minimize evaporation.
              </p>
            </div>
          </section>
        </div>

        {/* Recent Activity */}
        <section className="mt-8 bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 border-b border-gray-100">
              <div>
                <div className="font-medium text-gray-800">Yield Prediction</div>
                <div className="text-sm text-gray-500">2 hours ago</div>
                <div className="text-sm text-gray-600">Crop: Wheat - 4.2 tons/ha</div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 border-b border-gray-100">
              <div>
                <div className="font-medium text-gray-800">Crop Recommendation</div>
                <div className="text-sm text-gray-500">1 day ago</div>
                <div className="text-sm text-gray-600">Rice, Corn, Soybean</div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3">
              <div>
                <div className="font-medium text-gray-800">Irrigation Advice</div>
                <div className="text-sm text-gray-500">2 days ago</div>
                <div className="text-sm text-gray-600">Water 3 times per week</div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Features Section */}
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Get Crop Recommendations</h3>
            <p className="text-gray-600 mb-4">Get AI-powered crop recommendations for your conditions</p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition duration-200">
              Get Started →
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Irrigation & Fertilizer Advice</h3>
            <p className="text-gray-600 mb-4">Receive personalized irrigation and fertilizer advice</p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition duration-200">
              Get Started →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;