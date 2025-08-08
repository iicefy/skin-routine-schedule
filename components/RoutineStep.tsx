"use client";

import React from "react";
import PropTypes from "prop-types";
import { Sun, Droplet, Star } from "lucide-react";

interface Product {
  id: number;
  name: string;
  type: string;
}

interface RoutineStepProps {
  product: Product;
}

const RoutineStep: React.FC<RoutineStepProps> = ({ product }) => {
  // Helper to determine the icon based on product type
  const getIcon = (type: string) => {
    switch (type) {
      case "Retinol":
        return <Star className="text-indigo-500" />;
      case "Sunscreen":
        return <Sun className="text-yellow-500" />;
      case "Cleanser":
        return <Droplet className="text-cyan-500" />;
      case "Moisturizer":
        return <Droplet className="text-blue-500" />;
      case "Serum":
        return <Droplet className="text-pink-500" />;
      case "Essence":
        return <Droplet className="text-green-500" />;
      case "Mask":
        return <Droplet className="text-purple-500" />;
      default:
        return <Droplet className="text-gray-500" />;
    }
  };

  return (
    <div className="flex items-start space-x-3 py-2.5">
      <div className="mt-1">{getIcon(product.type)}</div>
      <div>
        <p className="font-semibold text-gray-800">{product.name}</p>
        <p className="text-sm text-gray-500">{product.type}</p>
      </div>
    </div>
  );
};

RoutineStep.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
  }).isRequired,
};

export default RoutineStep;
