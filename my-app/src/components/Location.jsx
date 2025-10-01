  


import React, { useRef, useState, useEffect, useCallback } from "react";
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

// Video data array with images for play overlay
const videos = [
  {
    id: "proposal",
    src: "https://d31za8na64dkj7.cloudfront.net/1_Proposal_video_d8cfdd45bf.mp4",
    title: "Proposal",
    description: "Because some moments deserve a magical setting.",
    label: "Proposal",
    img: "https://cpjlcwamma.cloudimg.io/New_Project_19_edaa3875ff.webp?width=700&height=1000&func=boundmin&force_format=webp&q=60"
  },
  {
    id: "fathersday",
    src: "https://d31za8na64dkj7.cloudfront.net/2_Fathers_day_video_e151b26c23.mp4",
    title: "Father’s Day",
    description: "From hugs to happy moments, Father’s Day felt extra special here.",
    label: "Father’s Day",
    img: "https://cpjlcwamma.cloudimg.io/New_Project_18_99e4cf1953.webp?width=700&height=1000&func=boundmin&force_format=webp&q=60"
  },
  {
    id: "arjun",
    src: "https://d31za8na64dkj7.cloudfront.net/3_Arjun_testi_cc574511e5.mp4",
    title: "Arjun Bijlani",
    description: "Arjun Shares His ELIVAAS Moment.",
    label: "Arjun Bijlani",
    img: "https://cpjlcwamma.cloudimg.io/New_Project_17_953f2eefaf.webp?width=700&height=1000&func=boundmin&force_format=webp&q=60"
  },
  {
    id: "manisha",
    src: "https://d31za8na64dkj7.cloudfront.net/6_Manisha_testi_ae14840cde.mp4",
    title: "Manisha Rani",
    description: "From the heart, Manisha Rani on her ELIVAAS experience.",
    label: "Manisha Rani",
    img: "https://cpjlcwamma.cloudimg.io/New_Project_14_e625b25c26.webp?width=700&height=1000&func=boundmin&force_format=webp&q=60"
  },
  {
    id: "anniversary",
    src: "https://d31za8na64dkj7.cloudfront.net/4_Anniversary_video_39b2636b6d.mp4",
    title: "Anniversary",
    description: "Years of love, one beautiful moment, celebrated at ELIVAAS.",
    label: "Anniversary",
    img: "https://cpjlcwamma.cloudimg.io/New_Project_16_32e777cd77.webp?width=700&height=1000&func=boundmin&force_format=webp&q=60"
  },
  {
    id: "friends",
    src: "https://d31za8na64dkj7.cloudfront.net/5_Friends_video_3b9bba4db0.mp4",
    title: "Friends",
    description: "Old friends, new memories, reunited where it feels just right.",
    label: "Friends",
    img: "https://cpjlcwamma.cloudimg.io/New_Project_15_0c6bb8b5d3.webp?width=700&height=1000&func=boundmin&force_format=webp&q=60"
  }
];

// Custom Play Button SVG
const PlayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={48}
    height={48}
    viewBox="0 0 48 48"
    fill="none"
  >
    <circle cx="24" cy="24" r="24" fill="white" fillOpacity="0.8" />
    <polygon points="20,16 34,24 20,32" fill="black" />
  </svg>
);

// Map configuration
const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

const defaultCenter = {
  lat: 15.6033, // Example coordinates for Goa (near the listed beaches)
  lng: 73.7441,
};

const libraries = ['places']; // Add the 'places' library if needed for search functionality

const pointsOfInterestData = [
  { lat: 15.6033, lng: 73.7441, name: "Chapora Fort", distance: "7.1 km" },
  { lat: 15.6083, lng: 73.7441, name: "Ozran", distance: "7.5 km" },
  { lat: 15.6105, lng: 73.7425, name: "Vagator Beach", distance: "7.3 km" },
  { lat: 15.5898, lng: 73.7483, name: "Anjuna Beach", distance: "8.9 km" },
  { lat: 15.6263, lng: 73.7388, name: "Morjim Beach", distance: "14.3 km" },
];

const Location = () => {
  const [active, setActive] = useState(1);
  const [playing, setPlaying] = useState(1);
  const carouselRef = useRef(null);

  // Map state and hook
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    // googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KE, // Use your API key here
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries,
  });
  const [map, setMap] = useState(null);

  // Center the active slide when changed
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const slide = carousel.children[active];
    if (!slide) return;
    const slideRect = slide.getBoundingClientRect();
    const carouselRect = carousel.getBoundingClientRect();
    const offset = slideRect.left - carouselRect.left - (carouselRect.width - slideRect.width) / 2;
    carousel.scrollBy({ left: offset, behavior: "smooth" });
  }, [active]);

  const goTo = (idx) => {
    setActive(idx);
    setPlaying(idx);
  };

  const handleDot = (idx) => goTo(idx);
  const handlePlay = (idx) => setPlaying(idx);

  // Map functions
  const onLoadMap = useCallback(function callback(map) {
    setMap(map);
    const bounds = new window.google.maps.LatLngBounds();
    pointsOfInterestData.forEach(poi => bounds.extend(poi));
    map.fitBounds(bounds);
  }, []);

  const onUnmountMap = useCallback(function callback(map) {
    setMap(null);
  }, []);

  // Function to pan to a marker when its text is clicked
  const handlePoiClick = (location) => {
    if (map) {
      map.panTo(location);
      map.setZoom(14); // Zoom in on the location for better visibility
    }
  };

  return (
    <div className="py-8">
      {/* Getting There */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Getting There
        </h2>
        <div className="bg-gray-200 h-96 rounded-xl flex items-center justify-center mb-6">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={defaultCenter}
              zoom={11}
              onLoad={onLoadMap}
              onUnmount={onUnmountMap}
            >
              {pointsOfInterestData.map((poi, index) => (
                <Marker
                  key={index}
                  position={poi}
                  title={poi.name}
                />
              ))}
            </GoogleMap>
          ) : (
            <p className="text-gray-500">Loading map...</p>
          )}
        </div>
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            Nearest point of interest
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 text-gray-600">
            {pointsOfInterestData.map((poi, index) => (
              <div
                key={index}
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => handlePoiClick(poi)}
              >
                <span className="font-semibold">{poi.name}</span> - {poi.distance}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Carousel */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Every stay has a story
        </h2>
        <div className="flex flex-col items-center">
          <div className="relative w-full max-w-6xl mx-auto">
            <div
              className="overflow-x-auto flex scrollbar-hide"
              style={{ padding: "30px 32px" }}
              data-slot="carousel-content"
              ref={carouselRef}
            >
              {videos.map((video, idx) => (
                <div
                  key={video.id}
                  role="group"
                  aria-roledescription="slide"
                  data-slot="carousel-item"
                  className="min-w-0 shrink-0 grow-0 transition-transform duration-300 ease-in-out"
                  style={{
                    flexBasis: "35.71%",
                    marginLeft: idx === 0 ? 0 : 20,
                    marginRight: idx === videos.length - 1 ? 0 : 20,
                    paddingLeft: 0,
                  }}
                >
                  <div className="w-full h-full">
                    <div className="relative rounded-3xl overflow-hidden shadow-lg sm:h-[400px] h-[370px] w-full">
                      <div className="relative w-full h-full">
                        {/* Show image as poster when not playing */}
                        {playing !== idx ? (
                          <>
                            <img
                              alt={video.title}
                              src={video.img}
                              className="object-cover h-full w-full cursor-pointer rounded-3xl"
                              onClick={() => handlePlay(idx)}
                            />
                            <div
                              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                              onClick={() => handlePlay(idx)}
                            >
                              <PlayIcon />
                            </div>
                          </>
                        ) : (
                          <video
                            src={video.src}
                            className="object-cover h-full w-full rounded-3xl cursor-pointer absolute inset-0"
                            loop
                            preload="none"
                            playsInline
                            autoPlay
                            controls
                            onClick={e => e.stopPropagation()}
                          />
                        )}
                        <div className="absolute top-3 left-3 bg-green-700 px-3 py-1 rounded-full text-xs font-semibold text-white">
                          {video.label}
                        </div>
                        <div className="absolute bottom-0 w-full p-4 px-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent text-white">
                          <h3 className="text-xl font-serif scale-90">{video.title}</h3>
                          <p className="text-xs scale-90">{video.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Dots and Arrows below carousel */}
            <div className="flex items-center justify-center gap-4 mt-1">
              <button
                className="p-1 rounded-full hover:bg-gray-100 transition"
                onClick={() => goTo(Math.max(active - 1, 0))}
                disabled={active === 0}
                aria-label="Previous"
              >
                <span className="text-2xl font-bold">&lt;</span>
              </button>
              <div className="flex gap-3">
                {videos.map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-3 h-3 rounded-full block transition-colors ${
                      idx === active ? "bg-[#b89a8c]" : "bg-[#eceaea]"
                    }`}
                    onClick={() => handleDot(idx)}
                    style={{ cursor: "pointer" }}
                  />
                ))}
              </div>
              <button
                className="p-1 rounded-full hover:bg-gray-100 transition"
                onClick={() => goTo(Math.min(active + 1, videos.length - 1))}
                disabled={active === videos.length - 1}
                aria-label="Next"
              >
                <span className="text-2xl font-bold">&gt;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;