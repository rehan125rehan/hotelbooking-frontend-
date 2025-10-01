// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// // import About from "./pages/About";
// // import Services from "./pages/Services";
// // import LocationPage from "./pages/LocationPage";
// // import ReviewsPage from "./pages/ReviewsPage";
// import "react-image-lightbox/style.css";

// function App() {
//   return (
//     <Router>
//       <div className="font-sans">
       
//         <Routes>
//           <Route path="/" element={<Home />} />
//           {/* <Route path="/about" element={<About />} />
//           <Route path="/services" element={<Services />} />
//           <Route path="/location" element={<LocationPage />} />
//           <Route path="/reviews" element={<ReviewsPage />} /> */}
//         </Routes>
        
//       </div>
//     </Router>
//   );
// }

// export default App;


import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
// import About from "./pages/About";
// import Services from "./pages/Services";
// import LocationPage from "./pages/LocationPage";
// import ReviewsPage from "./pages/ReviewsPage";
import "react-image-lightbox/style.css";

function App() {
  return (
    <div className="font-sans">
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/location" element={<LocationPage />} />
        <Route path="/reviews" element={<ReviewsPage />} /> */}
      </Routes>
    </div>
  );
}

export default App;