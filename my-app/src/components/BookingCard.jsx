
// import React, { useState } from 'react';
// import DatePickerPopup from './DatePickerPopup';
// import GuestsPopup from './GuestPopup';


// const BookingCard = () => {
//   const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
//   const [isGuestsPopupOpen, setIsGuestsPopupOpen] = useState(false);
//   const [checkInDate, setCheckInDate] = useState(null);
//   const [checkOutDate, setCheckOutDate] = useState(null);
//   const [adults, setAdults] = useState(1);
//   const [children, setChildren] = useState(0);

//   const handleDateSelect = (date) => {
//     if (!checkInDate) {
//       setCheckInDate(date);
//     } else if (!checkOutDate && date > checkInDate) {
//       setCheckOutDate(date);
//       setIsDatePickerOpen(false);
//     } else {
//       setCheckInDate(date);
//       setCheckOutDate(null);
//     }
//   };

//   const toggleDatePicker = () => {
//     setIsGuestsPopupOpen(false); // Close other popups
//     setIsDatePickerOpen(!isDatePickerOpen);
//   };

//   const toggleGuestsPopup = () => {
//     setIsDatePickerOpen(false); // Close other popups
//     setIsGuestsPopupOpen(!isGuestsPopupOpen);
//   };

//   const handleGuestChange = (type, change) => {
//     if (type === 'adults') {
//       setAdults(prev => Math.max(1, prev + change));
//     } else if (type === 'children') {
//       setChildren(prev => Math.max(0, prev + change));
//     }
//   };

//   const formatDate = (date) => {
//     return date ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';
//   };
  
//   const totalGuests = adults + children;

//   return (
//     <div>
//     <div className="bg-white rounded-3xl shadow-lg p-6 max-w-sm mx-auto">
//       <div className="flex items-baseline mb-6">
//         <span className="text-1xl font-bold">₹17,167</span>
//         <span className="text-sm text-gray-500">/night</span>
//       </div>

//       <div className="border border-gray-300 rounded-xl mb-4 relative">
//         <div className="grid grid-cols-2 border-b border-gray-300">
//           <div className="flex flex-col p-4 cursor-pointer" onClick={toggleDatePicker}>
//             <span className="text-red-300 text-sm">Check-In</span>
//             <p className="text-gray-900 font-medium">{formatDate(checkInDate) || 'Select Date'}</p>
//           </div>
//           <div className="flex flex-col p-4 cursor-pointer border-l border-gray-300" onClick={toggleDatePicker}>
//             <span className="text-red-300 text-sm">Check-Out</span>
//             <p className="text-gray-900 font-medium">{formatDate(checkOutDate) || 'Select Date'}</p>
//           </div>
//         </div>
//         <DatePickerPopup
//           isOpen={isDatePickerOpen}
//           onClose={() => setIsDatePickerOpen(false)}
//           onDateSelect={handleDateSelect}
//           checkInDate={checkInDate}
//           checkOutDate={checkOutDate}
//         />
//       </div>

//       <div className="relative">
//         <div className="flex items-center justify-between p-4 cursor-pointer border border-gray-300 rounded-xl mb-4 h-[50px]" onClick={toggleGuestsPopup}>
//           <div className='flex flex-col items-start gap-1'>
//             <span className="text-red-300 text-sm">Guests</span>
//             <span className="text-gray-700 font-medium text-sm">{totalGuests} Guest{totalGuests > 1 ? 's' : ''}</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5 text-gray-500"
//               viewBox="0 0 20 20"
//               fill="currentColor"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </div>
//         </div>
//         <GuestsPopup
//           isOpen={isGuestsPopupOpen}
//           onClose={() => setIsGuestsPopupOpen(false)}
//           onGuestChange={handleGuestChange}
//           adults={adults}
//           children={children}
//         />
//       </div>

//       <div className="flex items-center justify-between p-4 cursor-pointer border border-gray-300 rounded-xl mb-4 h-[50px]">
//         <div className='flex flex-col items-start gap-1'>
//           <span className="text-red-300 text-sm">Meals</span>
//           <span className="text-gray-700 font-medium text-sm">Select meal plan</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-5 w-5 text-gray-500"
//             viewBox="0 0 20 20"
//             fill="currentColor"
//           >
//             <path
//               fillRule="evenodd"
//               d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
//               clipRule="evenodd"
//             />
//           </svg>
//         </div>
//       </div>
//   </div>
      
//    <div>
//       <div className="bg-green-50 rounded-lg p-2 mt-[50px] flex items-start gap-3 border rounded-[10px] px-1">
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           className="h-6 w-6 text-green-600 shrink-0"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-7.618 3.04A12.012 12.012 0 003 16.5c0 3.12 2.333 6.041 5.922 7.151C10.6 24.312 12 24 12 24s1.4-0.312 3.078-0.349C18.667 22.541 21 19.62 21 16.5c0-4.012-3.24-8.016-8.382-9.516z"
//           />
//         </svg>
//         <div>
//           <h3 className="text-green-800 font-semibold mb-1 text-sm">Book Now – No Hidden Fees, 100% Secure!</h3>
//           <p className="text-green-600 text-xs">Transparent pricing, no surprises—just seamless stays.</p>
//         </div>
//       </div>
//       </div>
  
//     <div/>
//     /</div>
//   );
// };

// export default BookingCard;



import React, { useState } from 'react';
import DatePickerPopup from './DatePickerPopup';
import GuestsPopup from './GuestPopup';

const BookingCard = () => {
  
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isGuestsPopupOpen, setIsGuestsPopupOpen] = useState(false);
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [activeDateInput, setActiveDateInput] = useState(null); // New state variable

  const handleDateSelect = (date) => {
    // Check which input is active and set the date accordingly
    if (activeDateInput === 'check-in') {
      setCheckInDate(date);
      setCheckOutDate(null); // Clear check-out to start a new range
      setIsDatePickerOpen(false); // Close the popup after selection
    } else if (activeDateInput === 'check-out') {
      setCheckOutDate(date);
      setCheckInDate(null); // Clear check-in to start a new range
      setIsDatePickerOpen(false); // Close the popup after selection
    } else {
      // Default behavior if no specific input is active
      if (!checkInDate) {
        setCheckInDate(date);
      } else if (!checkOutDate && date > checkInDate) {
        setCheckOutDate(date);
        setIsDatePickerOpen(false);
      } else {
        setCheckInDate(date);
        setCheckOutDate(null);
      }
    }
  };

  const toggleDatePicker = (input) => {
    setIsGuestsPopupOpen(false); // Close other popups
    setActiveDateInput(input); // Set the active input
    setIsDatePickerOpen(!isDatePickerOpen);
  };

  const toggleGuestsPopup = () => {
    setIsDatePickerOpen(false); // Close other popups
    setIsGuestsPopupOpen(!isGuestsPopupOpen);
  };

  const handleGuestChange = (type, change) => {
    if (type === 'adults') {
      setAdults(prev => Math.max(1, prev + change));
    } else if (type === 'children') {
      setChildren(prev => Math.max(0, prev + change));
    }
  };

  const formatDate = (date) => {
    return date ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  };
  
  const totalGuests = adults + children;

  return (
     <div>
       <div>


    <div className="bg-white rounded-3xl shadow-lg p-6 max-w-sm mx-auto">
      <div className="flex items-baseline mb-6">
        <span className="text-1xl font-bold">₹17,167</span>
        <span className="text-sm text-gray-500">/night</span>
      </div>

      <div className="border border-gray-300 rounded-xl mb-4 relative">
        <div className="grid grid-cols-2 border-b border-gray-300">
          <div className="flex flex-col p-4 cursor-pointer" onClick={() => toggleDatePicker('check-in')}>
            <span className="text-red-300 text-sm">Check-In</span>
            <p className="text-gray-900 font-medium">{formatDate(checkInDate) || 'Select Date'}</p>
          </div>
          <div className="flex flex-col p-4 cursor-pointer border-l border-gray-300" onClick={() => toggleDatePicker('check-out')}>
            <span className="text-red-300 text-sm">Check-Out</span>
            <p className="text-gray-900 font-medium">{formatDate(checkOutDate) || 'Select Date'}</p>
          </div>
        </div>
        <DatePickerPopup
          isOpen={isDatePickerOpen}
          onClose={() => setIsDatePickerOpen(false)}
          onDateSelect={handleDateSelect}
          checkInDate={checkInDate}
          checkOutDate={checkOutDate}
        />
      </div>

      <div className="relative">
        <div className="flex items-center justify-between p-4 cursor-pointer border border-gray-300 rounded-xl mb-4 h-[50px]" onClick={toggleGuestsPopup}>
          <div className='flex flex-col items-start gap-1'>
            <span className="text-red-300 text-sm">Guests</span>
            <span className="text-gray-700 font-medium text-sm">{totalGuests} Guest{totalGuests > 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
        <GuestsPopup
          isOpen={isGuestsPopupOpen}
          onClose={() => setIsGuestsPopupOpen(false)}
          onGuestChange={handleGuestChange}
          adults={adults}
          children={children}
        />
      </div>

      <div className="flex items-center justify-between p-4 cursor-pointer border border-gray-300 rounded-xl mb-4 h-[50px]">
        <div className='flex flex-col items-start gap-1'>
          <span className="text-red-300 text-sm">Meals</span>
          <span className="text-gray-700 font-medium text-sm">Select meal plan</span>
        </div>
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-500"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div> 

       </div>

        </div>
      <div className="bg-green-50 rounded-lg p-2 mt-4 flex items-start gap-3 border rounded-[10px] px-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-green-600 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-7.618 3.04A12.012 12.012 0 003 16.5c0 3.12 2.333 6.041 5.922 7.151C10.6 24.312 12 24 12 24s1.4-0.312 3.078-0.349C18.667 22.541 21 19.62 21 16.5c0-4.012-3.24-8.016-8.382-9.516z"
          />
        </svg>
        <div>
          <h3 className="text-green-800 font-semibold mb-1 text-sm">Book Now – No Hidden Fees, 100% Secure!</h3>
          <p className="text-green-600 text-xs">Transparent pricing, no surprises—just seamless stays.</p>
        </div>
      </div>
    </div>




  );
};

export default BookingCard;
 