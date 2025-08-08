"use client";

import React from "react";
import PropTypes from "prop-types";
import { Sun, Moon, PlusCircle, Trash2 } from "lucide-react";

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

interface ScheduleEditorProps {
  schedule: Schedule[];
  setSchedule: React.Dispatch<React.SetStateAction<Schedule[]>>;
  products: Product[];
}

const ScheduleEditor: React.FC<ScheduleEditorProps> = ({ schedule, setSchedule, products }) => {
  // Generic handler to update a step in the routine
  const updateRoutine = (day: string, time: "am" | "pm", index: number, productId: string) => {
    const newSchedule = schedule.map((d) => {
      if (d.day === day) {
        const updatedTime = [...d[time]];
        updatedTime[index] = parseInt(productId, 10);
        return { ...d, [time]: updatedTime };
      }
      return d;
    });
    setSchedule(newSchedule);
  };

  // Adds a new step to a routine
  const addStep = (day: string, time: "am" | "pm") => {
    const newSchedule = schedule.map((d) => {
      if (d.day === day) {
        // Add the first product in the list as a default
        const newStepId = products.length > 0 ? products[0].id : 0;
        return { ...d, [time]: [...d[time], newStepId] };
      }
      return d;
    });
    setSchedule(newSchedule);
  };

  // Removes a step from a routine
  const removeStep = (day: string, time: "am" | "pm", index: number) => {
    const newSchedule = schedule.map((d) => {
      if (d.day === day) {
        const updatedTime = [...d[time]];
        updatedTime.splice(index, 1);
        return { ...d, [time]: updatedTime };
      }
      return d;
    });
    setSchedule(newSchedule);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
      <h3 className="font-bold text-2xl mb-4 text-gray-800">
        Edit Your Weekly Schedule
      </h3>
      <div className="space-y-6">
        {schedule.map((dayData) => (
          <div key={dayData.day} className="p-4 border rounded-xl bg-white">
            <h4 className="font-bold text-xl mb-3 text-indigo-700">
              {dayData.day}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* AM Editor */}
              <div>
                <h5 className="font-semibold mb-2 flex items-center">
                  <Sun className="text-yellow-500 mr-2" />
                  AM
                </h5>
                {dayData.am.map((productId, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <select
                      value={productId}
                      onChange={(e) =>
                        updateRoutine(dayData.day, "am", index, e.target.value)
                      }
                      className="w-full p-2 border rounded-lg bg-white focus:ring-2 focus:ring-indigo-500"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeStep(dayData.day, "am", index)}
                      className="p-2 text-gray-500 hover:bg-gray-200 rounded-full"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addStep(dayData.day, "am")}
                  className="mt-2 text-sm text-indigo-600 font-semibold flex items-center hover:text-indigo-800"
                >
                  <PlusCircle size={16} className="mr-1" />
                  Add Step
                </button>
              </div>
              {/* PM Editor */}
              <div>
                <h5 className="font-semibold mb-2 flex items-center">
                  <Moon className="text-indigo-500 mr-2" />
                  PM
                </h5>
                {dayData.pm.map((productId, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <select
                      value={productId}
                      onChange={(e) =>
                        updateRoutine(dayData.day, "pm", index, e.target.value)
                      }
                      className="w-full p-2 border rounded-lg bg-white focus:ring-2 focus:ring-indigo-500"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeStep(dayData.day, "pm", index)}
                      className="p-2 text-gray-500 hover:bg-gray-200 rounded-full"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addStep(dayData.day, "pm")}
                  className="mt-2 text-sm text-indigo-600 font-semibold flex items-center hover:text-indigo-800"
                >
                  <PlusCircle size={16} className="mr-1" />
                  Add Step
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

ScheduleEditor.propTypes = {
  schedule: PropTypes.arrayOf(
    PropTypes.shape({
      day: PropTypes.string.isRequired,
      am: PropTypes.arrayOf(PropTypes.number).isRequired,
      pm: PropTypes.arrayOf(PropTypes.number).isRequired,
    })
  ).isRequired,
  setSchedule: PropTypes.func.isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default ScheduleEditor;
