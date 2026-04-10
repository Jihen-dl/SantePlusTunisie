import React from "react";
import { FaInfoCircle } from "react-icons/fa";

const InfoItem = ({ label, value }) => {
  return (
    <div className="flex items-center space-x-2 text-gray-700">
      <FaInfoCircle className="text-blue-500" />
      <span className="font-semibold">{label}:</span>
      <span>{value || "Non spécifié"}</span>
    </div>
  );
};

export default InfoItem;
