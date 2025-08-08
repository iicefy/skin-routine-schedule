// app/page.js
"use client"; // This must be a client component to use state and localStorage

import React, { useState, useEffect } from "react";
import DayCard from "@/components/DayCard";

interface Product {
  id: number;
  name: string;
  type: string;
}

interface Schedule {
  day: string;
  am: number[];
  pm: number[];
}

const DEFAULT_PRODUCTS: Product[] = [
  { id: 1, name: "Gentle Cleanser", type: "Cleanser" },
  { id: 2, name: "Lanos/Laneige Essence", type: "Essence" },
  { id: 3, name: "INGU Brightening Serum", type: "Serum" },
  { id: 4, name: "CERAVE Moisturising Lotion", type: "Moisturizer" },
  { id: 5, name: "Sunscreen SPF 50+", type: "Sunscreen" },
  { id: 6, name: "COSRX 0.1 Retinol Cream", type: "Retinol" },
  { id: 7, name: "Hydrating Mask", type: "Mask" },
  { id: 8, name: "Clay / Exfoliating Mask", type: "Mask" },
  { id: 9, name: "Sleeping Mask", type: "Mask" },
];

const DEFAULT_SCHEDULE: Schedule[] = [
  { day: "Sunday", am: [1, 2, 3, 4, 5], pm: [1, 2, 7] },
  { day: "Monday", am: [1, 2, 3, 4, 5], pm: [1, 6, 4] },
  { day: "Tuesday", am: [1, 2, 3, 4, 5], pm: [1, 2, 7] },
  { day: "Wednesday", am: [1, 2, 3, 4, 5], pm: [1, 8, 2, 4] },
  { day: "Thursday", am: [1, 2, 3, 4, 5], pm: [1, 6, 4] },
  { day: "Friday", am: [1, 2, 3, 4, 5], pm: [1, 2, 9] }, // Friday is a pamper night
  { day: "Saturday", am: [1, 2, 3, 4, 5], pm: [1, 2, 7] },
];

export default function SchedulePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [schedule, setSchedule] = useState<Schedule[]>([]);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedProducts = localStorage.getItem("skincareProducts");
    setProducts(savedProducts ? JSON.parse(savedProducts) : DEFAULT_PRODUCTS);

    const savedSchedule = localStorage.getItem("skincareSchedule");
    setSchedule(savedSchedule ? JSON.parse(savedSchedule) : DEFAULT_SCHEDULE);
  }, []);

  const todayIndex = new Date().getDay();

  return (
    <>
      <header className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          Your Weekly Skincare Schedule
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          A simple plan for healthy, happy skin.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-8">
        {schedule.map((dayData, index) => (
          <DayCard
            key={dayData.day}
            dayData={dayData}
            products={products}
            isToday={index === todayIndex}
          />
        ))}
      </div>
    </>
  );
}
