import React from "react";

const PlaceholderIcon = ({ path, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`h-6 w-6 text-green-600 ${className || ""}`}
  >
    {path}
  </svg>
);

export default PlaceholderIcon;
