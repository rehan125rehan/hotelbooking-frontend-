// components/CancellationPolicy.js
import React from 'react';

const Cancellation = () => {
  return (
    <div className="py-8">
      <h2 className="text-2xl font-serif font-semibold text-gray-800 mb-6">Cancellation Policy</h2>

      {/* Cancellation Rules Box */}
      <div className="bg-pink-50 p-5 rounded-lg mb-6 border border-pink-200 w-[50%]">
        <div className="grid grid-cols-2 gap-4 text-gray-800">
          <div className="font-semibold text-black-700 text-[11px]">WITHIN</div>
          <div className="font-semibold text-black-700 text-[11px] text-right">No Refund</div>
          <div className="text-[11px]">15 days from check-in</div>
          <div className="text-right text-[11px]">Non-Refundable</div>
        </div>
      </div>

      {/* Important Notes */}
      <p className="text-sm text-gray-600 mb-2">
        **Refund if applicable will be processed within 7-9 days
      </p>
      <p className="text-sm text-gray-600 mb-10">
        **All bookings for blackout dates like Christmas, New Year etc will be non refundable.
      </p>

      {/* Contact Us Section */}
      <h2 className="text-2xl font-serif font-semibold text-gray-800 mb-4">Contact Us</h2>
      <p className="text-gray-600 mb-6">
        Still unsure about something? Let our experts take care of that for you.
      </p>

      {/* Call Us and Message Us Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button className="flex-1 flex items-center justify-center bg-red-800 text-white py-4 px-6 rounded-lg text-lg font-medium shadow-md hover:bg-red-900 transition-colors h-[5px] ">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          Call Us
        </button>
        <button className="flex-1 flex items-center justify-center bg-gray-800 text-white py-4 px-6 rounded-lg text-lg font-medium shadow-md hover:bg-gray-900 transition-colors h-[5px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          Message Us (24*7)
        </button>
      </div>
    </div>
  );
};

export default Cancellation;