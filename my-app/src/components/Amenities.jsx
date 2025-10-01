import React from "react";
import { Wifi, Car, Building, Users } from "lucide-react";

 const Amenities = () => (
  <div className="py-8">
    <h2 className="text-3xl font-bold text-gray-800 mb-2">Villa Amenities</h2>
    <h3 className="text-xl font-semibold text-gray-700 mb-6">Popular Features</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gray-200 rounded-lg">
          <Wifi className="w-6 h-6 text-gray-800" />
        </div>
        <span className="font-semibold text-gray-800">Wifi</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gray-200 rounded-lg">
          <Car className="w-6 h-6 text-gray-800" />
        </div>
        <span className="font-semibold text-gray-800">Parking</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gray-200 rounded-lg">
          <Building className="w-6 h-6 text-gray-800" />
        </div>
        <span className="font-semibold text-gray-800">Balcony</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gray-200 rounded-lg">
          <Users className="w-6 h-6 text-gray-800" />
        </div>
        <span className="font-semibold text-gray-800">Housekeeping staff</span>
      </div>
    </div>
    <div className="mt-8">
      <a href="#" className="text-red-600 font-semibold hover:underline">
        View All 37 Amenities
      </a>
    </div>
  </div>
);
export default Amenities;