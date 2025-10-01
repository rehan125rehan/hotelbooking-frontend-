// // components/ReviewsSection.js
// "use client" // This directive is necessary for client-side functionality like useState and event handlers in Next.js App Router.

// import React, { useState } from 'react';
// import { Star } from 'lucide-react'; // Assuming you have lucide-react or a similar icon library

// // Data for review platforms and some mock review content
// const reviewPlatforms = [
//   { name: 'All Reviews', id: 'all', logo: null },
//   { name: 'Airbnb', id: 'airbnb', logo: '/icons/airbnb.svg' },
//   { name: 'Booking.com', id: 'booking', logo: '/icons/booking.svg' },
//   { name: 'MakeMyTrip', id: 'makemytrip', logo: '/icons/makemytrip.svg' },
//   { name: 'Google', id: 'google', logo: '/icons/google.svg' },
// ];

// const mockReviews = {
//   all: [
//     { source: 'Airbnb', rating: 4.8, text: 'Fantastic stay, great location and amenities!' },
//     { source: 'Google', rating: 4.5, text: 'Very clean and spacious villa. Highly recommend.' },
//     { source: 'Booking.com', rating: 4.2, text: 'Enjoyed the pool and the friendly staff.' },
//   ],
//   airbnb: [
//     { source: 'Airbnb', rating: 4.8, text: 'Fantastic stay, great location and amenities!' },
//     { source: 'Airbnb', rating: 5.0, text: 'The hosts were very accommodating and helpful.' },
//   ],
//   booking: [
//     { source: 'Booking.com', rating: 4.2, text: 'Enjoyed the pool and the friendly staff.' },
//     { source: 'Booking.com', rating: 4.5, text: 'Beautiful property, well-maintained.' },
//   ],
//   makemytrip: [
//     { source: 'MakeMyTrip', rating: 4.0, text: 'Good experience. The food service was excellent.' },
//   ],
//   google: [
//     { source: 'Google', rating: 4.5, text: 'Very clean and spacious villa. Highly recommend.' },
//     { source: 'Google', rating: 4.8, text: 'Perfect for a family getaway.' },
//   ],
// };

// // Component to render a single review card
// const ReviewCard = ({ review }) => (
//   <div className="p-4 border border-gray-200 rounded-lg mb-4">
//     <div className="flex items-center mb-2">
//       <span className="text-xl font-semibold mr-2">{review.rating}</span>
//       <Star className="w-5 h-5 text-yellow-400 fill-current" />
//       <span className="ml-auto text-sm text-gray-500">Source: {review.source}</span>
//     </div>
//     <p className="text-gray-700">"{review.text}"</p>
//   </div>
// );

// const ReviewsSection = () => {
//   const [activePlatform, setActivePlatform] = useState('all');

//   const handlePlatformClick = (platformId) => {
//     setActivePlatform(platformId);
//   };

//   const currentReviews = mockReviews[activePlatform] || [];

//   return (
//     <div className="py-8 bg-white rounded-lg px-4">
//       <h2 className="text-4xl font-serif font-semibold text-gray-800 mb-6">Guests Reviews</h2>

//       {/* Review Categories/Filters */}
//       <div className="flex space-x-6 border-b border-gray-200 pb-4 overflow-x-auto scrollbar-hide">
//         {reviewPlatforms.map((platform) => (
//           <div
//             key={platform.id}
//             onClick={() => handlePlatformClick(platform.id)}
//             className={`
//               flex items-center space-x-2 pb-2 cursor-pointer transition-colors whitespace-nowrap
//               ${activePlatform === platform.id ? 'border-b-2 border-gray-800 text-gray-800 font-medium' : 'text-gray-500 hover:text-gray-700'}
//             `}
//           >
//             {/* Conditional rendering for logos */}
//             {platform.logo ? (
//               <img src={platform.logo} alt={`${platform.name} logo`} className="h-5 w-5" />
//             ) : null}
//             <span>{platform.name}</span>
//           </div>
//         ))}
//       </div>

//       <div className="mt-6">
//         <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-4">
//           {activePlatform === 'all' ? 'Overall Rating' : `${reviewPlatforms.find(p => p.id === activePlatform).name} Reviews`}
//         </h3>

//         {/* Display the reviews for the selected platform */}
//         {currentReviews.length > 0 ? (
//           currentReviews.map((review, index) => (
//             <ReviewCard key={index} review={review} />
//           ))
//         ) : (
//           <p className="text-gray-500">No reviews available for this platform.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReviewsSection;



// components/ReviewsSection.js
"use client";

import React, { useState } from 'react';
import { Star, BedDouble, CalendarCheck, Plane, Chrome } from 'lucide-react'; 

const reviewPlatforms = [
  { name: 'All Reviews', id: 'all', icon: null },
  { name: 'Airbnb', id: 'airbnb', icon: BedDouble },
  { name: 'Booking.com', id: 'booking', icon: CalendarCheck },
  { name: 'MakeMyTrip', id: 'makemytrip', icon: Plane },
  { name: 'Google', id: 'google', icon: Chrome },
];

const mockReviews = {
  all: [
    { source: 'Airbnb', rating: 4.8, text: 'Fantastic stay, great location and amenities!' },
    { source: 'Google', rating: 4.5, text: 'Very clean and spacious villa. Highly recommend.' },
    { source: 'Booking.com', rating: 4.2, text: 'Enjoyed the pool and the friendly staff.' },
  ],
  airbnb: [
    { source: 'Airbnb', rating: 4.8, text: 'Fantastic stay, great location and amenities!' },
    { source: 'Airbnb', rating: 5.0, text: 'The hosts were very accommodating and helpful.' },
  ],
  booking: [
    { source: 'Booking.com', rating: 4.2, text: 'Enjoyed the pool and the friendly staff.' },
    { source: 'Booking.com', rating: 4.5, text: 'Beautiful property, well-maintained.' },
  ],
  makemytrip: [
    { source: 'MakeMyTrip', rating: 4.0, text: 'Good experience. The food service was excellent.' },
  ],
  google: [
    { source: 'Google', rating: 4.5, text: 'Very clean and spacious villa. Highly recommend.' },
    { source: 'Google', rating: 4.8, text: 'Perfect for a family getaway.' },
  ],
};

const ReviewCard = ({ review }) => (
  <div className="p-4 border border-gray-200 rounded-lg mb-4">
    <div className="flex items-center mb-2">
      <span className="text-xl font-semibold mr-2">{review.rating}</span>
      <Star className="w-5 h-5 text-yellow-400 fill-current" />
      <span className="ml-auto text-sm text-gray-500">Source: {review.source}</span>
    </div>
    <p className="text-gray-700">"{review.text}"</p>
  </div>
);

const StarRating = ({ rating, totalStars = 5 }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="w-5 h-5 text-yellow-400 fill-current" />
      ))}
      {hasHalfStar && (
        <Star
          className="w-5 h-5 text-yellow-400 fill-current"
          style={{ clipPath: `inset(0 ${100 - (rating % 1) * 100}% 0 0)` }}
        />
      )}
      {[...Array(totalStars - fullStars - (hasHalfStar ? 1 : 0))].map((_, i) => (
        <Star key={`empty-${i}`} className="w-5 h-5 text-gray-300 fill-current" />
      ))}
    </div>
  );
};

const ReviewsSection = () => {
  const [activePlatform, setActivePlatform] = useState('all');

  const handlePlatformClick = (platformId) => {
    setActivePlatform(platformId);
  };

  const currentReviews = mockReviews[activePlatform] || [];

  const allReviews = Object.values(mockReviews).flat();
  const totalReviewsCount = allReviews.length;
  const totalRatingSum = allReviews.reduce((sum, review) => sum + review.rating, 0);
  const overallAverageRating = totalReviewsCount > 0 ? (totalRatingSum / totalReviewsCount).toFixed(1) : 'N/A';

  const selectedPlatform = reviewPlatforms.find(p => p.id === activePlatform);
  const IconComponent = selectedPlatform ? selectedPlatform.icon : null;

  return (
    <div className="py-8 bg-white rounded-lg px-4">
      <h2 className="text-2xl font-serif font-semibold text-gray-800 mb-6">Guests Reviews</h2>

      {activePlatform === 'all' && (
        <div className="flex flex-col md:flex-row items-center justify-start gap-4 mb-8">
          <div className="flex items-center gap-2">
            <span className="text-5xl font-bold font-serif text-gray-800">{overallAverageRating}</span>
            <span className="text-xl text-gray-500">/ 5</span>
          </div>
          <div className="flex flex-col">
            <StarRating rating={overallAverageRating} />
            <span className="text-sm text-gray-500 mt-1">Based on {totalReviewsCount} reviews</span>
          </div>
        </div>
      )}

      {/* Review Categories/Filters */}
      <div className="flex space-x-6 border-b border-gray-200 pb-4 overflow-x-auto scrollbar-hide">
        {reviewPlatforms.map((platform) => {
          const IconComponent = platform.icon;
          return (
            <div
              key={platform.id}
              onClick={() => handlePlatformClick(platform.id)}
              className={`
                flex items-center space-x-2 pb-2 cursor-pointer transition-colors whitespace-nowrap
                ${activePlatform === platform.id ? 'border-b-2 border-gray-800 text-gray-800 font-medium' : 'text-gray-500 hover:text-gray-700'}
              `}
            >
              {IconComponent && <IconComponent className="h-5 w-5" />}
              <span>{platform.name}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-4 flex items-center gap-2">
          {IconComponent && activePlatform !== 'all' && (
             <IconComponent className="h-6 w-6" /> 
          )}
          {activePlatform === 'all' ? 'All Reviews' : `${selectedPlatform.name} Reviews`}
        </h3>

        {currentReviews.length > 0 ? (
          currentReviews.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))
        ) : (
          <p className="text-gray-500">No reviews available for this platform.</p>
        )}
      </div>
    </div>
  );
};

export default ReviewsSection;