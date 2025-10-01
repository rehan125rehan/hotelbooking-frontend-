import React from "react";
import { ChevronLeft, ChevronRight, Trophy } from "lucide-react";
import thumb1Thumb from "../assets/thumb1.jpg";
import thumb2Thumb from "../assets/thumb2.jpg";
import thumb3Thumb from "../assets/thumb3.jpg";
 const Services = () => (
  <div className="py-8">
    <div className="flex items-center mb-4">
      <span className="flex items-center gap-2 border border-gray-300 rounded-full px-4 py-1 text-sm font-semibold text-gray-800">
        <Trophy className="w-4 h-4 text-yellow-500" />
        VIP Indulgences
      </span>
    </div>
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-3xl font-bold text-gray-800">Upgrade Your Stay</h2>
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100">
          <ChevronLeft />
        </button>
        <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100">
          <ChevronRight />
        </button>
      </div>
    </div>
    <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
      <div className="w-80 flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden">
        <img src={thumb2Thumb} alt="BBQ Non Veg" className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1">BBQ Non Veg</h3>
          <p className="text-sm text-gray-600">Any 4 Items (Veg & Chicken)</p>
        </div>
      </div>
      <div className="w-80 flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden">
        <img src={thumb1Thumb} alt="Only Snacks (no BBQ)" className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1">Only Snacks (no BBQ)</h3>
          <p className="text-sm text-gray-600">2 veg + 2 non veg. Price mentioned is for per service...</p>
        </div>
      </div>
      <div className="w-80 flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden">
        <img src={thumb3Thumb} alt="BBQ Veg" className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1">BBQ Veg</h3>
          <p className="text-sm text-gray-600">Any 4 Items (All veg)</p>
        </div>
      </div>
    </div>
  </div>
);

export default Services;  