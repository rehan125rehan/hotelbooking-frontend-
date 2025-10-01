import React, { useState, useEffect, useRef } from 'react';

const GuestsPopup = ({ isOpen, onClose, onGuestChange, adults, children }) => {
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div ref={popupRef} className="absolute top-[50px] left-0 right-0 z-50 bg-white rounded-xl shadow-2xl p-6 border border-primary-200">
      <div className="flex flex-col gap-4">
        {/* Adults Counter */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-gray-800 text-2xl">👤</span>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-800">Adults</span>
              <span className="text-sm text-gray-500">13 years & above</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onGuestChange('adults', -1)}
              className="p-1 border border-red-300 rounded-full text-red-500 disabled:text-gray-300 disabled:border-gray-300"
              disabled={adults <= 1}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
            <span className="font-medium text-sm text-gray-800">{adults}</span>
            <button
              onClick={() => onGuestChange('adults', 1)}
              className="p-1 border border-red-300 rounded-full text-red-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
        <hr className="border-gray-200" />
        {/* Children Counter */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-gray-800 text-2xl">👪</span>
            <div className="flex flex-col">
              <span className="font-semibold text-sm text-gray-800">Children</span>
              <span className="text-1x1 text-gray-500">Below 12 years</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onGuestChange('children', -1)}
              className="p-1 border border-red-300 rounded-full text-red-500 disabled:text-gray-300 disabled:border-gray-300"
              disabled={children <= 0}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
            <span className="font-medium text-gray-800">{children}</span>
            <button
              onClick={() => onGuestChange('children', 1)}
              className="p-1 border border-red-300 rounded-full text-red-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestsPopup;