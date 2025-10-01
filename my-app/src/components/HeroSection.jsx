// import React, { useState } from "react";
// import Lightbox from "react-image-lightbox";
// import hero from "../assets/hero.jpg";
// import thumb1 from "../assets/thumb1.jpg";
// import thumb2 from "../assets/thumb2.jpg";
// import thumb3 from "../assets/thumb3.jpg";

// const images = [hero, thumb1, thumb2, thumb3]; // add more here later

// export default function HeroSection() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [photoIndex, setPhotoIndex] = useState(0);

//   const openLightbox = (index) => {
//     setPhotoIndex(index);
//     setIsOpen(true);
//   };

//   return (
//     <section className="mb-6">
//       <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Large hero */}
//         <div className="col-span-2 relative cursor-pointer">
//           <img
//             src={hero}
//             alt="hero"
//             className="w-full h-80 object-cover rounded-xl"
//             onClick={() => openLightbox(0)}
//           />
//         </div>

//         {/* Right stacked images */}
//         <div className="flex flex-col gap-4">
//           {images.slice(1).map((img, i) => (
//             <div
//               key={i}
//               className="relative cursor-pointer"
//               onClick={() => openLightbox(i + 1)}
//             >
//               <img
//                 src={img}
//                 alt={`thumb-${i}`}
//                 className="w-full h-36 object-cover rounded-xl"
//               />
//               {i === images.slice(1).length - 1 && (
//                 <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
//                   +{images.length - 3}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox modal */}
//       {isOpen && (
//         <Lightbox
//           mainSrc={images[photoIndex]}
//           nextSrc={images[(photoIndex + 1) % images.length]}
//           prevSrc={images[(photoIndex + images.length - 1) % images.length]}
//           onCloseRequest={() => setIsOpen(false)}
//           onMovePrevRequest={() =>
//             setPhotoIndex((photoIndex + images.length - 1) % images.length)
//           }
//           onMoveNextRequest={() =>
//             setPhotoIndex((photoIndex + 1) % images.length)
//           }
//         />
//       )}
//     </section>
//   );
// }




// import React, { useState } from "react";
// import Lightbox from "react-image-lightbox";
// import "react-image-lightbox/style.css"; 
// import hero from "../assets/hero.jpg";
// import thumb1 from "../assets/thumb1.jpg";
// import thumb2 from "../assets/thumb2.jpg";
// import thumb3 from "../assets/thumb3.jpg";
// // Import more images as needed
// import thumb4 from "../assets/thumb4.jpg";
// import thumb5 from "../assets/thumb5.jpg";

// const images = [hero, thumb1, thumb2, thumb3, thumb4, thumb5];

// export default function HeroSection() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [photoIndex, setPhotoIndex] = useState(0);

//   const openLightbox = (index) => {
//     setPhotoIndex(index);
//     setIsOpen(true);
//   };

//   const showThumbnails = images.slice(1, 4);
//   const remainingImagesCount = images.length - 4;

//   return (
//     <section className="mb-6">
//       <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Large hero */}
//         <div className="col-span-2 relative cursor-pointer" onClick={() => openLightbox(0)}>
//           <img src={images[0]} alt="hero" className="w-full h-80 object-cover rounded-xl" />
//         </div>

//         {/* Right stacked images */}
//         <div className="flex flex-col gap-4">
//           {showThumbnails.map((img, i) => (
//             <div key={i} className="relative cursor-pointer" onClick={() => openLightbox(i + 1)}>
//               <img src={img} alt={`thumb-${i + 1}`} className="w-full h-36 object-cover rounded-xl" />
//               {i === showThumbnails.length - 1 && remainingImagesCount > 0 && (
//                 <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center text-white text-xl font-bold">
//                   +{remainingImagesCount}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox modal */}
//       {isOpen && (
//         <Lightbox
//           mainSrc={images[photoIndex]}
//           nextSrc={images[(photoIndex + 1) % images.length]}
//           prevSrc={images[(photoIndex + images.length - 1) % images.length]}
//           onCloseRequest={() => setIsOpen(false)}
//           onMovePrevRequest={() =>
//             setPhotoIndex((photoIndex + images.length - 1) % images.length)
//           }
//           onMoveNextRequest={() =>
//             setPhotoIndex((photoIndex + 1) % images.length)
//           }
//         />
//       )}
//     </section>
//   );
// }

// import React, { useState } from "react";
// import Lightbox from "react-image-lightbox";
// import "react-image-lightbox/style.css"; // Essential CSS for the lightbox
// import hero from "../assets/hero.jpg";
// import thumb1 from "../assets/thumb1.jpg";
// import thumb2 from "../assets/thumb2.jpg";
// import thumb3 from "../assets/thumb3.jpg";
// import thumb4 from "../assets/thumb4.jpg"; // You can add more images here
// import thumb5 from "../assets/thumb5.jpg"; // You can add more images here
// // All your images in one array for easy management
// const images = [hero, thumb1, thumb2, thumb3, thumb4 , thumb5];

// export default function HeroSection() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [photoIndex, setPhotoIndex] = useState(0);

//   // This function sets the photo index and opens the lightbox
//   const openLightbox = (index) => {
//     setPhotoIndex(index);
//     setIsOpen(true);
//   };

//   // Determine which thumbnail to show and how many extra images there are
//   const showThumbnails = images.slice(1, 4);
//   const remainingImagesCount = images.length - 4;

//   return (
//     <section className="mb-6">
//       <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Large hero image section */}
//         <div
//           className="col-span-2 relative cursor-pointer"
//           onClick={() => openLightbox(0)} // Pass 0 for the first image
//         >
//           <img
//             src={images[0]}
//             alt="hero"
//             className="w-full h-80 object-cover rounded-xl"
//           />
//         </div>

//         {/* Right stacked thumbnails section */}
//         <div className="flex flex-col gap-4">
//           {showThumbnails.map((img, i) => (
//             <div
//               key={i}
//               className="relative cursor-pointer"
//               onClick={() => openLightbox(i + 1)} // Correctly pass the index for each thumbnail
//             >
//               <img
//                 src={img}
//                 alt={`thumb-${i + 1}`}
//                 className="w-full h-36 object-cover rounded-xl"
//               />
//               {/* Only show the overlay on the last thumbnail and if there are remaining images */}
//               {i === showThumbnails.length - 1 && remainingImagesCount > 0 && (
//                 <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center text-white text-xl font-bold">
//                   +{remainingImagesCount}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox modal component */}
//       {isOpen && (
//         <Lightbox
//           mainSrc={images[photoIndex]}
//           nextSrc={images[(photoIndex + 1) % images.length]}
//           prevSrc={images[(photoIndex + images.length - 1) % images.length]}
//           onCloseRequest={() => setIsOpen(false)}
//           onMovePrevRequest={() =>
//             setPhotoIndex((photoIndex + images.length - 1) % images.length)
//           }
//           onMoveNextRequest={() =>
//             setPhotoIndex((photoIndex + 1) % images.length)
//           }
//         />
//       )}
//     </section>
//   );
// }


// import React, { useState, useEffect } from "react";
// import Lightbox from "react-image-lightbox";
// import "react-image-lightbox/style.css";
// import hero from "../assets/hero.jpg";
// import thumb1 from "../assets/thumb1.jpg";
// import thumb2 from "../assets/thumb2.jpg";
// import thumb3 from "../assets/thumb3.jpg";
// import thumb4 from "../assets/thumb4.jpg";
// import thumb5 from "../assets/thumb5.jpg";

// const images = [hero, thumb1, thumb2, thumb3, thumb4, thumb5];

// export default function HeroSection() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [photoIndex, setPhotoIndex] = useState(0);

//   // Preload images for faster lightbox opening
//   useEffect(() => {
//     images.forEach((src) => {
//       const img = new window.Image();
//       img.src = src;
//     });
//   }, []);

//   const openLightbox = (index) => {
//     setPhotoIndex(index);
//     setIsOpen(true);
//   };

//   const showThumbnails = images.slice(1, 4);
//   const remainingImagesCount = images.length - 4;

//   return (
//     <section className="mb-6">
//       <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Large hero image section */}
//         <div
//           className="col-span-2 relative cursor-pointer"
//           onClick={() => openLightbox(0)}
//         >
//           <img
//             src={images[0]}
//             alt="hero"
//             className="w-full h-80 object-cover rounded-xl"
//             onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Image+Not+Found"; }}
//           />
//         </div>
//         {/* Right stacked thumbnails section */}
//         <div className="flex flex-col gap-4">
//           {showThumbnails.map((img, i) => (
//             <div
//               key={i}
//               className="relative cursor-pointer"
//               onClick={() => openLightbox(i + 1)}
//             >
//               <img
//                 src={img}
//                 alt={`thumb-${i + 1}`}
//                 className="w-full h-36 object-cover rounded-xl"
//                 onError={(e) => { e.target.src = "https://via.placeholder.com/150?text=Image+Not+Found"; }}
//               />
//               {/* Only show the overlay on the last thumbnail and if there are remaining images */}
//               {i === showThumbnails.length - 1 && remainingImagesCount > 0 && (
//                 <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center text-white text-xl font-bold">
//                   +{remainingImagesCount}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//       {/* Lightbox modal component */}
//       {isOpen && (
//         <Lightbox
//           mainSrc={images[photoIndex]}
//           nextSrc={images[(photoIndex + 1) % images.length]}
//           prevSrc={images[(photoIndex + images.length - 1) % images.length]}
//           onCloseRequest={() => setIsOpen(false)}
//           onMovePrevRequest={() =>
//             setPhotoIndex((photoIndex + images.length - 1) % images.length)
//           }
//           onMoveNextRequest={() =>
//             setPhotoIndex((photoIndex + 1) % images.length)
//           }
//         />
//       )}
//     </section>
//   );
// }



import React, { useState } from "react";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";

// 1. Import thumbnail images for the gallery
// Ensure you have at least 3 thumbnail images available for the layout (1 large, 2 small)
// And then more full images for the +X count
import heroThumb from "../assets/hero.jpg";
import thumb1Thumb from "../assets/thumb1.jpg";
import thumb2Thumb from "../assets/thumb2.jpg";
import thumb3Thumb from "../assets/thumb3.jpg"; // This one will be part of the "+X" count
import thumb4Thumb from "../assets/thumb4.jpg";
import thumb5Thumb from "../assets/thumb5.jpg";
// import thumb6Thumb from "../assets/thumb6-thumb.jpg";
// import thumb7Thumb from "../assets/thumb7-thumb.jpg";

// 2. Import full-resolution images for the lightbox
// Make sure these correspond to your thumbnail images by index
import heroFull from "../assets/hero.jpg";
import thumb1Full from "../assets/thumb1.jpg";
import thumb2Full from "../assets/thumb2.jpg";
import thumb3Full from "../assets/thumb3.jpg";
import thumb4Full from "../assets/thumb4.jpg";
import thumb5Full from "../assets/thumb5.jpg";
// import thumb6Full from "../assets/thumb6.jpg";
// import thumb7Full from "../assets/thumb7.jpg";

// Use separate arrays for thumbnails and full-size images
// For the example, I'm using more images to demonstrate the "+X" count effectively
const thumbnailImages = [
  heroThumb,
  thumb1Thumb,
  thumb2Thumb,
  thumb3Thumb,
  thumb4Thumb,
  thumb5Thumb,
  // thumb6Thumb,
  // thumb7Thumb,
];
const fullImages = [
  heroFull,
  thumb1Full,
  thumb2Full,
  thumb3Full,
  thumb4Full,
  thumb5Full,
//   thumb6Full,
//   thumb7Full,
];

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openLightbox = (index) => {
    setPhotoIndex(index);
    setIsOpen(true);
  };

  // We want to show only the first two thumbnails on the right.
  // So we slice from index 1 (the second image) up to index 3 (exclusive)
  const visibleThumbnails = thumbnailImages.slice(1, 3); // Gets thumb1Thumb and thumb2Thumb

  // The total number of images that are *not* the main image or the two visible thumbnails
  // So, total images - 1 (main) - 2 (visible thumbnails) = remaining
  const remainingImagesCount = fullImages.length - 3; // Use fullImages.length for total count

  return (
    <section className="mb-6">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-4"> {/* Adjusted gap for visual */}
        {/* Large hero image section using the thumbnail version */}
        <div
          className="col-span-2 relative cursor-pointer overflow-hidden rounded-xl" // Added overflow-hidden to ensure rounded corners
          onClick={() => openLightbox(0)}
        >
          <img
            src={thumbnailImages[0]}
            alt="hero"
            className="w-full h-full object-cover" // h-full to fill the div
          />
        </div>

        {/* Right stacked thumbnails section */}
        <div className="flex flex-col gap-4">
          {visibleThumbnails.map((img, i) => (
            <div
              key={i}
              className="relative cursor-pointer overflow-hidden rounded-xl" // Added overflow-hidden
              onClick={() => openLightbox(i + 1)} // Correctly pass the index for each thumbnail
            >
              <img
                src={img}
                alt={`thumb-${i + 1}`}
                className="w-full h-44 object-cover" // Adjusted height for two images to fit nicely, you can tune this
              />
              {/* Overlay on the LAST visible thumbnail if there are remaining images */}
              {i === visibleThumbnails.length - 1 && remainingImagesCount > 0 && (
                <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  +{remainingImagesCount}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox modal component uses the full-resolution images */}
      {isOpen && (
        <Lightbox
          mainSrc={fullImages[photoIndex]}
          nextSrc={fullImages[(photoIndex + 1) % fullImages.length]}
          prevSrc={fullImages[(photoIndex + fullImages.length - 1) % fullImages.length]}
          onCloseRequest={() => setIsOpen(false)}
          onMovePrevRequest={() =>
            setPhotoIndex((photoIndex + fullImages.length - 1) % fullImages.length)
          }
          onMoveNextRequest={() =>
            setPhotoIndex((photoIndex + 1) % fullImages.length)
          }
        />
      )}
    </section>
  );
}