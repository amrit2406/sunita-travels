import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaChair, // Max Seats
  FaRupeeSign, // Price
  FaCheckCircle, // Checkmark for Amenities
  FaTimes, // Close Button
  FaWhatsapp, // Enquiry Modal
  FaTag, // Floating Label Icon
  FaHeart, // Icon for Marriage section
} from "react-icons/fa"; // Using Font Awesome icons
import c1 from "../../assets/c1.png";
import c2 from "../../assets/c2.png";
import c3 from "../../assets/c3.png";
import c4 from "../../assets/c4.png";
import c5 from "../../assets/c5.png";
import c6 from "../../assets/c6.png";
import c9 from "../../assets/c9.png";
import m1 from "../../assets/m1.png";
import m2 from "../../assets/m2.png";
import m3 from "../../assets/m3.png";
import m4 from "../../assets/m4.png";
import m5 from "../../assets/m5.png";
import m6 from "../../assets/m6.png";

// Define custom color variables (UNCHANGED)
const PRIMARY_COLOR = "#00D4BB"; // Brighter Teal-Green
const ACCENT_COLOR = "#00CB67"; // Deeper Green

// Mock Cab Data (Unchanged)
const cabData = [
  {
    id: 1,
    name: "Swift Dzire",
    image: c1,
    description:
      "The ideal choice for premium travel and business transfers. Experience comfort, space, and style.",
    details: {
      seats: 4,
      price24hr: "₹ 5,500",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 2,
    name: "Innova ",
    image: c3,
    description:
      "Spacious and rugged, perfect for family trips or group tours across varied terrains. Safety assured.",
    details: {
      seats: 7,
      price24hr: "₹ 8,200",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 3,
    name: "Innova Crysta",
    image: c2,
    description:
      "The most economical option for small groups. Reliable, fuel-efficient, and easy to maneuver in the city.",
    details: {
      seats: 7,
      price24hr: "₹ 4,000",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 4,
    name: "Ertiga",
    image: c4,
    description:
      "For large groups and corporate events. Equipped with charging points and ample space for luggage.",
    details: {
      seats: 7,
      price24hr: "₹ 15,000",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 5,
    name: "Bolero",
    image: c5,
    description:
      "For large groups and corporate events. Equipped with charging points and ample space for luggage.",
    details: {
      seats: 7,
      price24hr: "₹ 15,000",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 9,
    name: "Traveller 13",
    image: c6,
    description:
      "For large groups and corporate events. Equipped with charging points and ample space for luggage.",
    details: {
      seats: 13,
      price24hr: "₹ 15,000",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 6,
    name: "Traveller 17",
    image: c6,
    description:
      "For large groups and corporate events. Equipped with charging points and ample space for luggage.",
    details: {
      seats: 17,
      price24hr: "₹ 15,000",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 7,
    name: "Traveller 20",
    image: c6,
    description:
      "For large groups and corporate events. Equipped with charging points and ample space for luggage.",
    details: {
      seats: 20,
      price24hr: "₹ 15,000",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 8,
    name: "Traveller 26",
    image: c6,
    description:
      "For large groups and corporate events. Equipped with charging points and ample space for luggage.",
    details: {
      seats: 26,
      price24hr: "₹ 15,000",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
  {
    id: 9,
    name: "SML Bus 40",
    image: c9,
    description:
      "For large groups and corporate events. Equipped with charging points and ample space for luggage.",
    details: {
      seats: 40 ,
      price24hr: "₹ 15,000",
      amenities: [
        "With 1 driver",
        "Bottled Water (2)",
        "24*7 support",
      ],
    },
  },
];

// --- Mock Marriage Car Data (Unchanged) ---
const marriageCarData = [
  {
    id: 9,
    name: "Vintage Rolls-Royce",
    image: m1,
    description:
      "Timeless elegance and classic luxury for your grand entrance. Comes with a dedicated chauffeur in uniform.",
    details: {
      seats: 2,
      price24hr: "On Request",
      amenities: ["Car decoration with flowers", "Sunroof cars for marriage", "Driver"],
    },
    isFeatured: true, // Unique feature for this section
  },
  {
    id: 10,
    name: "Honda City",
    image: m2,
    description:
      "Modern sophistication and plush interiors. The ultimate choice for a stylish and comfortable wedding ride.",
    details: {
      seats: 4,
      price24hr: "₹ 12,000",
      amenities: ["Car decoration with flowers", "Sunroof cars for marriage", "Driver"],
    },
  },
  {
    id: 11,
    name: "Verna",
    image: m3,
    description:
      "Perfect for the entire bridal party. A spacious and festive option to start the celebrations early!",
    details: {
      seats: 4,
      price24hr: "₹ 25,000",
      amenities: ["Car decoration with flowers", "Sunroof cars for marriage", "Driver"],
    },
  },
  {
    id: 12,
    name: "Audi",
    image: m4,
    description:
      "Perfect for the entire bridal party. A spacious and festive option to start the celebrations early!",
    details: {
      seats: 4,
      price24hr: "₹ 25,000",
      amenities: ["Car decoration with flowers", "Sunroof cars for marriage", "Driver"],
    },
  },
  {
    id: 13,
    name: "Bmw",
    image: m5,
    description:
      "Perfect for the entire bridal party. A spacious and festive option to start the celebrations early!",
    details: {
      seats: 4,
      price24hr: "₹ 25,000",
      amenities: ["Car decoration with flowers", "Sunroof cars for marriage", "Driver"],
    },
  },
  {
    id: 14,
    name: "Mercedes",
    image: m6,
    description:
      "Perfect for the entire bridal party. A spacious and festive option to start the celebrations early!",
    details: {
      seats: 4,
      price24hr: "₹ 25,000",
      amenities: ["Car decoration with flowers", "Sunroof cars for marriage", "Driver"],
    },
  },
];

// Combine all data for modal functionality
const allCabData = [...cabData, ...marriageCarData]; 

// --- Sub-Components ---

// 1. Reusable Modal Backdrop (Unchanged)
const ModalBackdrop = ({ children, onClose }) => (
  <motion.div
    className="fixed inset-0 bg-white/10 backdrop-blur-md z-40 flex items-center justify-center p-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    {children}
  </motion.div>
);

// 2. View Details Modal (Restored to use PRIMARY_COLOR)
const DetailsModal = ({ cab, onClose }) => {
    // Both sections use the PRIMARY_COLOR
    const itemColor = PRIMARY_COLOR;
    const isMarriageCar = cab.id >= 5;

    return (
        <ModalBackdrop onClose={onClose}>
            <motion.div
                className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 md:p-8 relative max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"
                >
                    <FaTimes className="w-6 h-6" />
                </button>

                <h3 className="text-3xl font-extrabold text-black mb-2">
                    {cab.name} Details
                </h3>
                <p className="text-gray-600 mb-6 border-b pb-4 border-gray-200">
                    {cab.description}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                    {/* Seats */}
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg shadow-sm">
                        <FaChair className="text-2xl" style={{ color: itemColor }} />
                        <div>
                            <p className="text-sm font-medium text-gray-500">Max Seats</p>
                            <p className="text-xl font-bold text-black">{cab.details.seats}</p>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg shadow-sm">
                        <FaRupeeSign className="text-2xl" style={{ color: itemColor }} />
                        <div>
                            <p className="text-sm font-medium text-gray-500">Price ({isMarriageCar ? "Event" : "24 Hrs"})</p>
                            <p className="text-xl font-bold text-black">
                                {cab.details.price24hr}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Free Amenities */}
                <h4 className="text-xl font-bold text-black mb-4">Included Amenities</h4>
                <div className="space-y-3">
                    {cab.details.amenities.map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                            <FaCheckCircle className="w-5 h-5" style={{ color: itemColor }} />
                            <span className="text-gray-700">{item}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </ModalBackdrop>
    );
};

// 3. Enquiry Modal (WhatsApp Form) (Unchanged, uses ACCENT_COLOR)
const EnquiryModal = ({ cab, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: `I'm interested in the ${cab.name}. Please contact me regarding booking and pricing.`,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEnquireSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Placeholder WhatsApp Number (replace with actual number)
    const whatsappNumber = "919876543210";

    const whatsappMessage = `
*New Cab Enquiry - Sunita Travels*
Cab: ${cab.name}
Name: ${formData.name}
Phone: ${formData.phone}
Message: ${formData.message}
`;

    const encodedMessage = encodeURIComponent(whatsappMessage.trim());
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp link
    window.open(whatsappUrl, "_blank");

    // Simulate form submission completion
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  return (
    <ModalBackdrop onClose={onClose}>
      <motion.div
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 md:p-8 relative max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"
        >
          <FaTimes className="w-6 h-6" />
        </button>

        <FaWhatsapp
          className="w-10 h-10 mx-auto mb-4"
          style={{ color: ACCENT_COLOR }}
        />
        <h3 className="text-3xl font-extrabold text-black text-center mb-2">
          Inquire About the {cab.name}
        </h3>
        <p className="text-gray-600 text-center mb-6">
          Your inquiry will be sent directly to our team via WhatsApp.
        </p>

        <form onSubmit={handleEnquireSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-custom-primary outline-none"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Contact Number (Required for follow-up)"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-custom-primary outline-none"
          />
          <textarea
            name="message"
            placeholder="Your Message / Booking Dates"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-custom-primary outline-none"
          ></textarea>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded-lg text-white font-bold transition-all duration-300 flex items-center justify-center space-x-2"
            style={{ backgroundColor: ACCENT_COLOR }}
            disabled={isSubmitting}
          >
            <FaWhatsapp className="w-5 h-5" />
            <span>
              {isSubmitting
                ? "Opening WhatsApp..."
                : "Send Inquiry via WhatsApp"}
            </span>
          </motion.button>
        </form>
      </motion.div>
    </ModalBackdrop>
  );
};

// 4. Reusable Cab Card Component (MODIFIED to remove pink/rose)
const CabCard = ({ cab, index, handleViewDetails, handleEnquireNow, isMarriage }) => {
    // All styles now use the original teal/green scheme
    const baseBorderColor = "border-gray-200";
    const hoverBorderColor = "hover:border-transparent";
    const hoverShadow = "hover:shadow-2xl hover:shadow-teal-500/20";
    const accentLineGradient = "bg-gradient-to-r from-teal-500 to-emerald-500";
    const hoverTextColor = "group-hover:text-teal-700";
    const viewDetailsColors = "border-teal-600 text-teal-600 hover:bg-gradient-to-r hover:from-teal-600 hover:to-emerald-500";
    const enquireButtonColors = "bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-700 hover:to-emerald-600";
    const featuredLabelColor = "text-teal-300";
    const glowEffect = "bg-gradient-to-br from-teal-500/10 via-transparent to-emerald-500/10";
    
    // Icon and Text change based on section
    const tagIcon = isMarriage ? <FaHeart className="w-3 h-3" style={{ color: featuredLabelColor }} /> : <FaTag className="w-3 h-3" style={{ color: featuredLabelColor }} />;
    const featuredText = isMarriage ? "Premium Wedding Car" : "Featured Cab";

    return (
        <motion.div
            key={cab.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`group relative overflow-hidden rounded-2xl shadow-xl bg-gradient-to-br from-white to-gray-50 
              border ${baseBorderColor} ${hoverBorderColor} ${hoverShadow} transition-all duration-500`}
        >
            {/* Image with overlay and hover zoom */}
            <div className="relative h-56 overflow-hidden">
                <img
                    src={cab.image}
                    alt={cab.name}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                            `https://placehold.co/600x400/00D4BB/FFFFFF?text=Cab+Image`;
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>

                {/* Floating Label */}
                <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5 rounded-full bg-yellow-600/80 backdrop-blur-md border border-white/40 text-white text-xs font-semibold">
                    {tagIcon}
                    {featuredText}
                </div>
            </div>

            {/* Card Content */}
            <div className="relative p-6">
                <h3 className={`text-2xl font-bold text-gray-900 ${hoverTextColor} transition-colors duration-300`}>
                    {cab.name}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mt-2 mb-6 line-clamp-2">
                    {cab.description}
                </p>

                {/* Gradient Accent Line */}
                <div className={`h-1.5 w-16 ${accentLineGradient} mx-0 rounded-full mb-6 group-hover:w-24 transition-all duration-500`}></div>

                {/* Buttons Side by Side */}
                <div className="flex gap-3">
                    <motion.button
                        onClick={() => handleViewDetails(cab)}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`flex-1 py-3 rounded-lg border-2 font-semibold hover:text-white transition-all duration-300 ${viewDetailsColors}`}
                    >
                        View Details
                    </motion.button>

                    <motion.button
                        onClick={() => handleEnquireNow(cab)}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`flex-1 py-3 rounded-lg text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 ${enquireButtonColors}`}
                    >
                        Enquire Now
                    </motion.button>
                </div>
            </div>

            {/* Glow effect on hover */}
            <div
                className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 
                ${glowEffect} pointer-events-none`}
            ></div>
        </motion.div>
    );
};


// --- Main Component ---

export default function Cabs() {
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [selectedCab, setSelectedCab] = useState(null);

  const handleViewDetails = (cab) => {
    setSelectedCab(cab);
    setShowDetailsModal(true);
  };

  const handleEnquireNow = (cab) => {
    setSelectedCab(cab);
    setShowEnquiryModal(true);
  };

  const closeModal = () => {
    setShowDetailsModal(false);
    setShowEnquiryModal(false);
    setSelectedCab(null);
  };

  return (
    // Style injection for custom Tailwind colors
    <section className="relative bg-white text-gray-900 py-16 px-4 sm:px-8 lg:px-16 overflow-hidden">
      <style jsx global>{`
        .text-custom-primary {
          color: ${PRIMARY_COLOR};
        }
        .bg-custom-primary {
          background-color: ${PRIMARY_COLOR};
        }
        .border-custom-accent {
          border-color: ${ACCENT_COLOR};
        }
        .hover-bg-accent:hover {
          background-color: ${ACCENT_COLOR};
        }
      `}</style>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* --- 1. Regular Fleet Header --- */}
        <motion.div
          className="text-center mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-base uppercase tracking-[0.3em] text-custom-primary font-semibold mb-3">
            YOUR RIDE, OUR RESPONSIBILITY
          </p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight leading-snug text-black">
            Our Premium Fleet Selection
          </h2>
          <div className="h-1 w-20 bg-custom-primary mx-auto mt-5 rounded-full"></div>
        </motion.div>

        {/* --- 1. Cab Grid --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {cabData.map((cab, index) => (
            <CabCard
                key={cab.id}
                cab={cab}
                index={index}
                handleViewDetails={handleViewDetails}
                handleEnquireNow={handleEnquireNow}
                isMarriage={false}
            />
          ))}
        </div>
        
        {/* --- Horizontal Rule Separator --- */}
        <hr className="my-16 border-gray-200" />


        {/* --- 2. Marriage Cars Header (New Section) --- */}
        <motion.div
          className="text-center mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-base uppercase tracking-[0.3em] text-custom-primary font-semibold mb-3">
            A MEMORABLE START TO YOUR JOURNEY
          </p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight leading-snug text-black">
            Luxury Wedding Car Rentals
          </h2>
          {/* Using PRIMARY_COLOR for the separator line */}
          <div className="h-1 w-20 bg-custom-primary mx-auto mt-5 rounded-full"></div>
        </motion.div>

        {/* --- 2. Marriage Car Grid (New Section) --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {marriageCarData.map((cab, index) => (
             <CabCard
                key={cab.id}
                cab={cab}
                index={index}
                handleViewDetails={handleViewDetails}
                handleEnquireNow={handleEnquireNow}
                isMarriage={true} // Pass the flag
            />
          ))}
        </div>

      </div>

      {/* Modals are rendered here using AnimatePresence for smooth transitions */}
      <AnimatePresence>
        {showDetailsModal && selectedCab && (
          <DetailsModal cab={selectedCab} onClose={closeModal} />
        )}
        {showEnquiryModal && selectedCab && (
          <EnquiryModal cab={selectedCab} onClose={closeModal} />
        )}
      </AnimatePresence>
    </section>
  );
}