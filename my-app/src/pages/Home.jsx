


import React, { useState, useEffect } from "react";
import HeroSection from "../components/HeroSection";
import Tabs from "../components/Tabs";

// Import all tab components
import Overview from "../components/Overview";
import AboutHome from "../components/AboutHome";
import Services from "../components/Services";
import Amenities from "../components/Amenities";
import Spaces from "../components/Spaces";
import Location from "../components/Location";
import Cancellation from "../components/Cancellation";
import Reviews from "../components/Reviews";
import BookingCard from "../components/BookingCard";  

const sections = [
  "Overview",
  "AboutHome",
  "Services",
  "Amenities",
  "Space",
  "Location",
  "Cancellation",
  "Reviews",
];

const Home = () => {
  const [activeTab, setActiveTab] = useState("Overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
          
            setActiveTab(entry.target.id);
          }
        });
      },
      {
        root: null, // viewport
        rootMargin: '0px 0px -50% 0px', // When the middle of the section is in view
        threshold: 0,
      }
    );

    // Observe each section
    sections.forEach((sectionId) => {
      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        observer.observe(sectionElement);
      }
    });

    // Clean up the observer on unmount
    return () => {
      sections.forEach((sectionId) => {
        const sectionElement = document.getElementById(sectionId);
        if (sectionElement) {
          observer.unobserve(sectionElement);
        }
      });
    };
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Sticky Tabs below hero */}
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Two-column layout */}
      <div className="flex flex-col md:flex-row gap-6 p-6">
        {/* LEFT SIDE → Tab Content */}
        <div className="flex-1">
          <section id="Overview" className="pb-8">
            <Overview />
          </section>
          <section id="AboutHome" className="pb-8">
            <AboutHome />
          </section>
          <section id="Services" className="pb-8">
            <Services />
          </section>
          <section id="Amenities" className="pb-8">
            <Amenities />
          </section>
          <section id="Space" className="pb-8">
            <Spaces />
          </section>
          <section id="Location" className="pb-3">
            <Location />
          </section>
          <section id="Cancellation" className="pb-8">
            <Cancellation />
          </section>
          <section id="Reviews" className="pb-8">
            <Reviews />
          </section>
        </div>
        
        {/* RIGHT SIDE → Booking / Info */}
       <div className="w-full md:w-1/3">
          <div className="md:sticky md:top-24"> {/* Make the card sticky */}
            <BookingCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
