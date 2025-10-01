

import React, { useState } from "react";
import { ArrowRight, ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";

// Component for the Check-In/Out Content
const CheckInContent = () => (
  <div className="bg-white rounded-lg p-6">
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <h3 className="flex items-center gap-2 font-semibold text-red-600 mb-3">
          <ArrowRight className="w-5 h-5 text-gray-800" /> Check-In
        </h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>Check-in: From 02:00 PM onwards</li>
          <li>Please carry a valid ID for verification</li>
          <li>Early check-in may be possible upon request, subject to availability</li>
        </ul>
      </div>
      <div>
        <h3 className="flex items-center gap-2 font-semibold text-red-600 mb-3">
          <ArrowLeft className="w-5 h-5 text-gray-800" /> Check-Out
        </h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>Check-out: By 11:00 AM</li>
          <li>Late check-out requests can be accommodated based on availability</li>
        </ul>
      </div>
    </div>
  </div>
);

// Component for the Villa Rules Content
const VillaRulesContent = () => (
  <div className="bg-white rounded-lg p-6">
    <div className="mb-4">
      <h3 className="font-semibold text-gray-800">Check-in Instructions:</h3>
      <p className="text-sm text-gray-600">Check-in: 2 PM | Check-out: 11 AM</p>
    </div>
    <div className="mb-4">
      <h3 className="font-semibold text-gray-800">Refund Policy:</h3>
      <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
        <li>For cancellations that comply with our policy terms, refunds will be processed as per the details below:</li>
        <li>Refunds are only available if the full payment has been made; partial payments are non-refundable.</li>
        <li>Refunds will be processed within 7-9 days post cancellation request.</li>
      </ul>
    </div>
    <div className="mb-4">
      <h3 className="font-semibold text-gray-800">Security Deposit Amount:</h3>
      <p className="text-sm text-gray-600">10,000</p>
    </div>
    <div className="mb-4">
      <h3 className="font-semibold text-gray-800">Security Deposit Refund Policy:</h3>
      <p className="text-sm text-gray-600">Refunds will be processed within 4-7 working days after property inspection. Your adherence to this timeline is appreciated.</p>
    </div>
    <div className="space-y-4">
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Noise & disturbances:</h3><p className="text-sm text-gray-600">Keep noise levels reasonable, especially between 10 pm and 7 am; no loud parties or events.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Smoking:</h3><p className="text-sm text-gray-600">Smoking is strictly prohibited inside the villa. Designated smoking areas are available outdoors.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Chewing tobacco:</h3><p className="text-sm text-gray-600">Strictly prohibited with no exceptions.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Pets:</h3><p className="text-sm text-gray-600">Pets are not allowed on the property.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Occupancy:</h3><p className="text-sm text-gray-600">Follow maximum occupancy limits. Additional guests need prior approval.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Damages:</h3><p className="text-sm text-gray-600">Guests are responsible for any damages or breakages during their stay. Please report any incidents to the management promptly. Charges may apply for repairs or replacements.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Cleanliness:</h3><p className="text-sm text-gray-600">Please keep the villa clean, use the designated trash bins and avoid littering the property.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Safety & security:</h3><p className="text-sm text-gray-600">Lock all doors and windows when leaving. We will not be responsible for any loss or theft of personal belongings.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Amenities & facilities:</h3><p className="text-sm text-gray-600">Use the provided amenities responsibly and adhere to any posted guidelines.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Compliance:</h3><p className="text-sm text-gray-600">Follow local laws and regulations. Illegal activities will result in eviction and potential legal action.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Upkeep:</h3><p className="text-sm text-gray-600">Daily cleaning is compulsory. Kindly cooperate with our housekeeping team.</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Standard occupancy:</h3><p className="text-sm text-gray-600">5 guests</p></div>
      <div className="mb-2"><h3 className="font-semibold text-gray-800">Maximum occupancy:</h3><p className="text-sm text-gray-600">7 guests (Additional charges apply for extra guests beyond standard occupancy.)</p></div>
    </div>
  </div>
);

// Component for the Security Deposit Content
const SecurityDepositContent = () => (
  <div className="bg-white rounded-lg p-6">
    <h3 className="font-bold text-lg mb-2">Security Deposit</h3>
    <h4 className="font-semibold text-gray-800 mb-4">Security Deposit: ₹7,000</h4>
    <p className="text-sm text-gray-600 leading-relaxed">
      At ELIVAAS, we collect a refundable security deposit of ₹7,000 per villa to ensure the property is maintained in excellent condition for every
      guest. This amount is collected 48 hours prior to check-in via UPI, credit/debit card, or bank transfer. The deposit is fully refundable and will
      be returned within 5–7 working days after check-out, provided there are no damages to the property, violations of house rules, or delays in
      check-out procedures. In case of any deductions, guests will receive a detailed breakdown. Please note that the deposit amount may vary
      for premium properties or high-value bookings, and for group stays, a consolidated deposit may be applicable.
    </p>
  </div>
);

// Component for the Meals Content
const MealsContent = () => (
  <div className="bg-white rounded-lg p-6">
    <h3 className="font-bold text-lg mb-4">Meals</h3>
    <p className="text-sm text-gray-600 mb-4">
      Enjoy a selection of veg and non-veg meals during your stay.
    </p>
    <h4 className="font-semibold text-gray-800 mb-2">Additional features:</h4>
    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
      <li>A chef-on-call service is available at an additional cost, along with an exclusive in-house menu.</li>
      <li>Guests are allowed to access the kitchen for cooking.</li>
      <li>Ordering food from outside is permitted.</li>
    </ul>
  </div>
);

// Component for a single, collapsible FAQ item
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <div
        className="py-3 flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold text-gray-800">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </div>
      {isOpen && (
        <div className="py-3 text-sm text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
};

// Data for all FAQ questions and answers
const faqData = [
  {
    category: "PRE STAY",
    items: [
      { id: 1, question: "Is there a minimum age requirement for renting a vacation home with ELIVAAS?", answer: "Yes, the primary renter must be at least 18 years old." },
      { id: 2, question: "Is there parking available at the vacation rental?", answer: "Yes, parking is available for guests." },
      { id: 3, question: "What is included in my vacation rental?", answer: "Your rental includes standard amenities, linens, and kitchen essentials. Check the property listing for full details." },
      { id: 4, question: "What is the check-in process like?", answer: "The check-in process is straightforward. We'll send you detailed instructions 48 hours prior to your arrival." },
      { id: 5, question: "What is the cancellation policy for ELIVAAS vacation rentals?", answer: "Our cancellation policy varies by property. Please refer to the specific listing's policy." },
      { id: 6, question: "What should I do if I have a problem during my stay?", answer: "Contact our concierge or on-site staff immediately, and we'll assist you promptly." },
    ],
  },
  {
    category: "CONCIERGE",
    items: [
      { id: 7, question: "Are there additional charges for concierge services?", answer: "Some concierge services may incur an additional charge, which will be communicated beforehand." },
      { id: 8, question: "Can the concierge assist with medical emergencies?", answer: "Yes, our concierge can assist with medical emergencies by helping to contact local medical services." },
      { id: 9, question: "What types of concierge services does ELIVAAS offer?", answer: "We offer a range of services, including transportation, activity booking, and restaurant reservations." },
    ],
  },
  {
    category: "POST STAY",
    items: [
      { id: 10, question: "Can I provide feedback or a review of my stay?", answer: "Yes, we highly encourage you to leave a review after your stay to help us improve." },
      { id: 11, question: "Can I request a copy of my invoice or receipt?", answer: "Yes, you can request a copy of your invoice or receipt via our customer support." },
      { id: 12, question: "I forgot an item at my vacation rental. What should I do?", answer: "Please contact us immediately with a description of the item, and we will do our best to help you retrieve it." },
      { id: 13, question: "What can we expect from this Property?", answer: "Expect a comfortable and well-maintained property with all the amenities listed on the page." },
      { id: 14, question: "When will my security deposit be refunded?", answer: "Your security deposit will be refunded within 4-7 working days after your check-out, pending a successful property inspection." },
    ],
  },
];

// Component for the FAQs Content
const FAQsContent = () => (
  <div className="bg-white rounded-lg p-6">
    <h3 className="font-bold text-lg mb-6">FAQs</h3>
    {faqData.map((section, index) => (
      <div key={index} className="space-y-4 mt-8">
        <h4 className="text-sm font-bold text-red-600 uppercase tracking-wide">
          {section.category}
        </h4>
        {section.items.map((item) => (
          <FAQItem key={item.id} question={item.question} answer={item.answer} />
        ))}
      </div>
    ))}
  </div>
);

// The main component that renders the "About Home" page
const AboutHome = () => {
  const [activeTab, setActiveTab] = useState("Check-In");

  // This function determines which content to display based on the activeTab state
  const renderTabContent = () => {
    switch (activeTab) {
      case "Check-In":
        return <CheckInContent />;
      case "Villa Rules":
        return <VillaRulesContent />;
      case "Security Deposit":
        return <SecurityDepositContent />;
      case "Meals":
        return <MealsContent />;
      case "FAQs":
        return <FAQsContent />;
      default:
        return null;
    }
  };

  // This function returns the correct CSS classes for the active button
  const getButtonClasses = (tabName) => {
    return `
      font-semibold py-2 px-6 rounded-lg whitespace-nowrap
      ${activeTab === tabName ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-800'}
    `;
  };

  return (
    <div className="space-y-8 p-6">
      {/* About Home Description */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">About Home</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Graced with vintage details, hand-laid Portuguese tiles, terrazzo
          flooring, and a breezy balcony that opens to lush greenery, this villa
          is a verdant retreat that captures the essence of Goan susegad, slow,
          soulful, and serene. Thoughtfully curated to strike a quiet harmony
          between old-world charm and conscious living, every element invites
          you into a space that feels both timeless and deeply grounded.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          Just 2-4 minutes from Assagao’s boutique stores, refined residences,
          and favourites like Jamun, Mojigao, and Gunpowder, and a short drive
          to Anjuna and Vagator’s iconic shores, the villa offers effortless
          access to both tranquility and vibrance....
        </p>
        <button className="text-red-600 font-semibold hover:underline">
          Read more
        </button>
      </div>

      {/* Section Tabs */}
      <div className="flex space-x-2 text-sm md:space-x-4 overflow-x-auto">
        <button onClick={() => setActiveTab("Check-In")} className={getButtonClasses("Check-In")}>Check-In</button>
        <button onClick={() => setActiveTab("Villa Rules")} className={getButtonClasses("Villa Rules")}>Villa Rules</button>
        <button onClick={() => setActiveTab("Security Deposit")} className={getButtonClasses("Security Deposit")}>Security Deposit</button>
        <button onClick={() => setActiveTab("Meals")} className={getButtonClasses("Meals")}>Meals</button>
        <button onClick={() => setActiveTab("FAQs")} className={getButtonClasses("FAQs")}>FAQs</button>
      </div>

      {/* Conditionally rendered content */}
      {renderTabContent()}
    </div>
  );
};

export default AboutHome;