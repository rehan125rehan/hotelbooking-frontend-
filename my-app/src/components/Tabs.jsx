// import React from "react";

// const Tabs = ({ activeTab, setActiveTab }) => {
//   const tabs = [
//     "Overview",
//     "About Home",
//     "Services",
//     "Amenities",
//     "Space",
//     "Location",
//     "Cancellation ",
//     "Reviews",
//   ];

//   return (
//     <div className="bg-white shadow-sm border-b">
//       <div className="max-w-7xl mx-auto px-4 py-4">
//         <nav className="flex gap-6 overflow-x-auto">
//           {tabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`pb-3 px-2 border-b-2 transition-colors whitespace-nowrap ${
//                 activeTab === tab
//                   ? "border-red-600 text-red-600 font-semibold"
//                   : "border-transparent text-gray-600 hover:text-gray-800"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </nav>
//       </div>
//     </div>
//   );
// };

// export default Tabs;



import React, { useRef, useEffect, useState } from "react";

const Tabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    "Overview",
    "About Home",
    "Services",
    "Amenities",
    "Space",
    "Location",
    "Cancellation ",
    "Reviews",
  ];

  const tabsRef = useRef(null);
  const [underlineStyle, setUnderlineStyle] = useState({});

  useEffect(() => {
    if (tabsRef.current) {
      const activeElement = tabsRef.current.querySelector(
        `[data-tab="${activeTab}"]`
      );
      if (activeElement) {
        setUnderlineStyle({
          width: activeElement.offsetWidth,
          left: activeElement.offsetLeft,
        });
      }
    }
  }, [activeTab]);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    // Smooth scroll to the corresponding section
    document.getElementById(tab.replace(/\s+/g, '')).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 relative">
        <nav
          className="flex gap-6 overflow-x-auto scrollbar-hide"
          ref={tabsRef}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              data-tab={tab}
              onClick={() => handleTabClick(tab)}
              className={`pb-3 px-2 transition-colors whitespace-nowrap relative z-10 ${
                activeTab === tab
                  ? "text-red-600 font-semibold"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div
          className="absolute bottom-0 h-1 bg-red-600 transition-all duration-300 ease-in-out"
          style={underlineStyle}
        />
      </div>
    </div>
  );
};

export default Tabs;