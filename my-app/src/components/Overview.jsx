// import React from "react";
// import { Users } from "lucide-react";

// export const SeniorCitizenBadge = () => (
//   <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center gap-3 mb-8">
//     <div className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center">
//       <Users className="w-5 h-5 text-orange-600" />
//     </div>
//     <div>
//       <h3 className="font-semibold text-orange-800">Senior Citizen Friendly</h3>
//       <p className="text-sm text-orange-600">
//         Designed for a relaxed senior-friendly stay
//       </p>
//     </div>
//   </div>
// );

// export const AboutHome = () => (
//   <div className="mb-8">
//     <h2 className="text-2xl font-bold mb-4">About Home</h2>
//     <p className="text-gray-600 leading-relaxed mb-4">
//       Graced with vintage details, hand-laid Portuguese tiles...
//     </p>
//     <button className="text-red-600 font-semibold hover:underline">
//       Read more
//     </button>
//   </div>
// );

// export const CheckInOutInfo = () => (
//   <div className="bg-gray-50 rounded-lg p-6">
//     <div className="grid md:grid-cols-2 gap-6">
//       <div>
//         <h3 className="font-semibold text-red-600 mb-3">Check-In</h3>
//         <ul className="space-y-2 text-sm text-gray-600">
//           <li>Check-in: From 02:00 PM onwards</li>
//           <li>Please carry a valid ID</li>
//         </ul>
//       </div>
//       <div>
//         <h3 className="font-semibold text-red-600 mb-3">Check-Out</h3>
//         <ul className="space-y-2 text-sm text-gray-600">
//           <li>Check-out: By 11:00 AM</li>
//         </ul>
//       </div>
//     </div>
//   </div>
// );

// const Overview = () => (
//   <div className="space-y-8">
//     <SeniorCitizenBadge />
//     <AboutHome />
//     <CheckInOutInfo />
//   </div>
// );

// export default Overview;



import React from "react";
import { User, Bed, Bath } from "lucide-react";

const Overview = () => (
  <div className="space-y-8 p-6">
    {/* Property Header Section */}
    <div className="mb-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Amayah Neer | Serene 3-BHK Heritage Villa Near Assagao's Finest
      </h1>
      <p className="text-gray-600 text-lg mb-4">Assagao, North Goa</p>
      <div className="flex items-center space-x-6 text-gray-600">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5" />
          <span className="font-semibold">7 guests</span>
        </div>
        <div className="flex items-center gap-2">
          <Bed className="w-5 h-5" />
          <span className="font-semibold">3 Bedrooms</span>
        </div>
        <div className="flex items-center gap-2">
          <Bath className="w-5 h-5" />
          <span className="font-semibold">3 Bathrooms</span>
        </div>
      </div>
    </div>
    
    {/* Senior Citizen Friendly Badge */}
    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center gap-3 mb-8">
      <div className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center">
        <User className="w-5 h-5 text-orange-600" />
      </div>
      <div>
        <h3 className="font-semibold text-orange-800">Senior Citizen Friendly</h3>
        <p className="text-sm text-orange-600">
          Designed for a relaxed senior-friendly stay
        </p>
      </div>
    </div>
  </div>
);

export default Overview;