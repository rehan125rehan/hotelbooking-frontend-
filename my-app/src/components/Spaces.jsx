import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import thumb1Thumb from "../assets/thumb1.jpg";
import thumb2Thumb from "../assets/thumb2.jpg";
import thumb3Thumb from "../assets/thumb3.jpg"; // This one will be part of the "+X" count
 const Spaces = () => (
  <div className="py-8">
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-3xl font-bold text-gray-800">Spaces</h2>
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
        <img src={thumb1Thumb} alt="Living area" className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1">Living area</h3>
          <p className="text-sm text-gray-600">Elegant space with pink sofa, white couch & floral armchair</p>
        </div>
      </div>
      <div className="w-80 flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden">
        <img src={thumb2Thumb} alt="Dining area" className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1">Dining area</h3>
          <p className="text-sm text-gray-600">Chic dining space with an intimate dining setup</p>
        </div>
      </div>
      <div className="w-80 flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden">
        <img src={thumb3Thumb} alt="Kitchen" className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1">Kitchen</h3>
          <p className="text-sm text-gray-600">Sleek modular setup with ample storage</p>
        </div>
      </div>
    </div>
  </div>
);
export default Spaces;  