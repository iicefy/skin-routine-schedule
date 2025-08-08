"use client";

import React from "react";
import PropTypes from "prop-types";
import { Sun, Moon } from "lucide-react";
import RoutineStep from "./RoutineStep";

interface Product {
  id: number;
  name: string;
  type: string;
}

interface DayData {
  day: string;
  am: number[];
  pm: number[];
}

interface DayCardProps {
  dayData: DayData;
  products: Product[];
  isToday: boolean;
}

const DayCard: React.FC<DayCardProps> = ({ dayData, products, isToday }) => {
  const getProductById = (id: number) => products.find((p) => p.id === id);

  return (
    <div
      className={`transition-all duration-300 rounded-2xl shadow-lg ${
        isToday ? "bg-white ring-4 ring-indigo-500" : "bg-gray-50"
      } overflow-hidden`}
    >
      <div
        className={`p-4 ${
          isToday ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-800"
        }`}
      >
        <h3 className="font-bold text-xl text-center">{dayData.day}</h3>
      </div>
      <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AM Routine Section */}
        <div>
          <div className="flex items-center mb-3">
            <Sun className="text-yellow-500 mr-4" />
            <h4 className="font-bold text-lg text-gray-800 py-2">AM Routine</h4>
          </div>
          <div className="divide-y divide-gray-200">
            {dayData.am
              .map((id) => getProductById(id))
              .filter((p): p is Product => !!p)
              .map((p, i) => (
                <RoutineStep key={`am-${i}`} product={p} />
              ))}
          </div>
        </div>
        {/* PM Routine Section */}
        <div>
          <div className="flex items-center mb-3">
            <Moon className="text-indigo-500 mr-4" />
            <h4 className="font-bold text-lg text-gray-800 py-2">PM Routine</h4>
          </div>
          <div className="divide-y divide-gray-200">
            {dayData.pm
              .map((id) => getProductById(id))
              .filter((p): p is Product => !!p)
              .map((p, i) => (
                <RoutineStep key={`pm-${i}`} product={p} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

DayCard.propTypes = {
  dayData: PropTypes.shape({
    day: PropTypes.string.isRequired,
    am: PropTypes.arrayOf(PropTypes.number).isRequired,
    pm: PropTypes.arrayOf(PropTypes.number).isRequired,
  }).isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
    })
  ).isRequired,
  isToday: PropTypes.bool.isRequired,
};

export default DayCard;
