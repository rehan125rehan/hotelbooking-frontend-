// import React, { useState, useEffect, useRef } from 'react';

// const DatePickerPopup = ({ isOpen, onClose, onDateSelect }) => {
//   const [currentMonth, setCurrentMonth] = useState(new Date()); // Represents the first month
//   const popupRef = useRef(null);

//   // Close popup if clicked outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (popupRef.current && !popupRef.current.contains(event.target)) {
//         onClose();
//       }
//     };
//     if (isOpen) {
//       document.addEventListener('mousedown', handleClickOutside);
//     } else {
//       document.removeEventListener('mousedown', handleClickOutside);
//     }
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [isOpen, onClose]);


//   if (!isOpen) return null;

//   const getMonthDates = (date) => {
//     const year = date.getFullYear();
//     const month = date.getMonth();
//     const firstDayOfMonth = new Date(year, month, 1);
//     const lastDayOfMonth = new Date(year, month + 1, 0);
//     const daysInMonth = lastDayOfMonth.getDate();

//     // Get the day of the week for the first day (0 for Sunday, 1 for Monday, etc.)
//     // Adjust so Monday is 0
//     let startDay = firstDayOfMonth.getDay();
//     if (startDay === 0) startDay = 6; // Sunday becomes 6
//     else startDay -= 1; // Monday becomes 0, Tuesday 1, etc.

//     const dates = [];
//     // Add empty placeholders for days before the 1st of the month
//     for (let i = 0; i < startDay; i++) {
//       dates.push(null);
//     }
//     // Add actual days
//     for (let i = 1; i <= daysInMonth; i++) {
//       dates.push(new Date(year, month, i));
//     }
//     return dates;
//   };

//   const getDayName = (dayIndex) => {
//     const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
//     return days[dayIndex];
//   };

//   const nextMonth = () => {
//     setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
//   };

//   const prevMonth = () => {
//     setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
//   };

//   const renderMonth = (date) => {
//     const monthName = date.toLocaleString('en-US', { month: 'long' });
//     const year = date.getFullYear();
//     const dates = getMonthDates(date);

//     return (
//       <div className="w-1/2 p-2">
//         <div className="text-center font-semibold text-gray-800 mb-4">
//           {`${monthName} ${year}`}
//         </div>
//         <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-gray-500 mb-2">
//           {Array.from({ length: 7 }).map((_, i) => (
//             <span key={i} className={i >= 5 ? 'text-red-500' : ''}>
//               {getDayName(i)}
//             </span>
//           ))}
//         </div>
//         <div className="grid grid-cols-7 gap-1 text-center text-gray-800">
//           {dates.map((day, index) => (
//             <button
//               key={index}
//               className={`p-2 rounded-full h-8 w-8 flex items-center justify-center
//                 ${day ? 'hover:bg-gray-100 cursor-pointer' : 'cursor-default text-gray-300'}
//                 ${day && day.getDay() === 0 || day && day.getDay() === 6 ? 'text-red-500' : ''}
//               `}
//               onClick={() => day && onDateSelect(day)}
//               disabled={!day} // Disable empty cells
//             >
//               {day ? day.getDate() : ''}
//             </button>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   return (
//    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
//       <div ref={popupRef} className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-2xl">
//         <div className="flex justify-between items-center mb-4">
//           <button onClick={prevMonth} className="p-2 rounded-full hover:bg-gray-100 transition">
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
//           </button>
//           <div className="flex space-x-4 flex-grow justify-center">
//             {/* These will be rendered by renderMonth now */}
//           </div>
//           <button onClick={nextMonth} className="p-2 rounded-full hover:bg-gray-100 transition">
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
//           </button>
//         </div>
//         <div className="flex">
//             {renderMonth(currentMonth)}
//             {renderMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
//         </div>
//         <div className="text-right mt-4">
//           <button onClick={() => onDateSelect(null)} className="text-red-600 hover:underline">
//             Clear dates
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DatePickerPopup;


import React, { useState, useEffect, useRef } from 'react';

const DatePickerPopup = ({ isOpen, onClose, onDateSelect, checkInDate, checkOutDate }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const popupRef = useRef(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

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

  const getMonthDates = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const dates = [];

    let startDay = firstDayOfMonth.getDay();
    if (startDay === 0) startDay = 6;
    else startDay -= 1;

    for (let i = 0; i < startDay; i++) {
      dates.push(null);
    }
    for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
      dates.push(new Date(year, month, i));
    }
    return dates;
  };

  const getDayName = (dayIndex) => {
    const days = ['M', 'Tu', 'W', 'Th', 'F', 'Sa', 'S'];
    return days[dayIndex];
  };

  const nextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const isPastDate = (day) => day < today;
 
  const isSelected = (day) => day && ((checkInDate && day.toDateString() === checkInDate.toDateString()) || (checkOutDate && day.toDateString() === checkOutDate.toDateString()));
  const isInRange = (day) => {
    if (checkInDate && checkOutDate) {
      return day > checkInDate && day < checkOutDate;
    }
    return false;
  };

  const renderMonth = (date) => {
    const monthName = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();
    const dates = getMonthDates(date);

    return (
      <div className="w-1/2 p-2">
        <div className="text-center font-semibold text-gray-800 mb-4">
          {`${monthName} ${year}`}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-gray-500 mb-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i} className={i >= 5 ? 'text-red-500' : ''}>
              {getDayName(i)}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-gray-800">
          {dates.map((day, index) => {
            const isDisabled = !day || isPastDate(day);
            const isSelectedDay = isSelected(day);
            const isDayInRange = isInRange(day);

            return (
              <button
                key={index}
                className={`p-2 rounded-full h-8 w-8 flex items-center justify-center
                  ${isDisabled ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-gray-200 cursor-pointer'}
                  ${isSelectedDay ? 'bg-black text-white ' : ''}
                  ${isDayInRange && !isSelectedDay ? 'bg-gray-200' : ''}
                  ${day && (day.getDay() === 0 || day.getDay() === 6) && !isSelectedDay ? 'text-red-500' : ''}
                `}
                onClick={() => !isDisabled && onDateSelect(day)}
                disabled={isDisabled}
              >
                {day ? day.getDate() : ''}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="absolute top-[80px] z-50 left-0 w-full">
      <div ref={popupRef} className="bg-white rounded-xl shadow-2xl p-2 w-full  border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <button onClick={prevMonth} className="p-2 rounded-full hover:bg-gray-100 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={nextMonth} className="p-2 rounded-full hover:bg-gray-100 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div className="flex">
          {renderMonth(currentMonth)}
          {renderMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
        </div>
        <div className="text-right mt-4">
          <button onClick={() => onDateSelect(null)} className="text-red-600 hover:underline">
            Clear dates
          </button>
        </div>
      </div>
    </div>
  );
};

export default DatePickerPopup;