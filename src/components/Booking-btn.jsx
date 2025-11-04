import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBookOpen, FaPlane, FaBed, FaCar, FaTimes, FaWhatsapp } from "react-icons/fa";

// Define custom color variables
const PRIMARY_COLOR = "#00D4BB"; // Brighter Teal-Green
const ACCENT_COLOR = "#00CB67"; // Deeper Green

// --- Sub-Components (Modals remain the same for functionality) ---

// Reusable Modal Backdrop
const ModalBackdrop = ({ children, onClose }) => (
  <motion.div
    className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    {children}
  </motion.div>
);

// Centralized Inquiry Form Modal (Logic and appearance remain the same)
const InquiryModal = ({ service, onClose }) => {
  const [formData, setFormData] = useState({ 
    name: "", 
    phone: "", 
    message: `I would like to make a new inquiry regarding ${service} services. Please provide more details.` 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEnquireSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const whatsappNumber = "917752036737"; 
    
    const whatsappMessage = `
*New Service Inquiry - Sunita Travels*
Service: ${service}
Name: ${formData.name}
Phone: ${formData.phone}
Message: ${formData.message}
`;

    const encodedMessage = encodeURIComponent(whatsappMessage.trim());
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
        setIsSubmitting(false);
        onClose();
    }, 1000); 
  };

  return (
    <ModalBackdrop onClose={onClose}>
      <motion.div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 md:p-8 relative max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors">
          <FaTimes className="w-6 h-6" />
        </button>

        <FaWhatsapp className="text-4xl mx-auto mb-4" style={{ color: ACCENT_COLOR }} />
        <h3 className="text-3xl font-extrabold text-black text-center mb-2">Book Your {service}</h3>
        <p className="text-gray-600 text-center mb-6">Fill in your details and we'll reach out on WhatsApp.</p>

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
            placeholder="Contact Number (Required)"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-custom-primary outline-none"
          />
          <textarea
            name="message"
            placeholder={`Tell us about your ${service} needs...`}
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
            <FaWhatsapp className="text-xl" />
            <span>{isSubmitting ? "Opening WhatsApp..." : "Send Inquiry via WhatsApp"}</span>
          </motion.button>
        </form>
      </motion.div>
    </ModalBackdrop>
  );
};

// Helper component for the vertical option buttons
const VerticalOptionButton = ({ label, Icon, onClick, variants }) => (
  <motion.button
    variants={variants}
    onClick={onClick}
    className="w-full px-4 py-3 whitespace-nowrap flex items-center justify-end space-x-3 text-white font-medium text-base rounded-lg transition-colors duration-300 shadow-md"
    style={{ backgroundColor: PRIMARY_COLOR }}
    whileHover={{ backgroundColor: ACCENT_COLOR, x: -5 }} // Slight shift on hover
  >
    <span>{label}</span>
    <Icon className="text-lg" />
  </motion.button>
);


// --- Main Component ---

export default function FloatingBookingWidget() {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setIsHovered(false); 
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  // Framer Motion variants for the vertical options list (Desktop)
  const listVariants = {
    hidden: { 
      opacity: 0, 
      y: 20, 
      transition: { 
        staggerChildren: 0.05, 
        staggerDirection: 1, 
        when: "afterChildren",
        duration: 0.3
      } 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        staggerChildren: 0.1,
        when: "beforeChildren",
        duration: 0.3
      } 
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  // Define custom styles for Tailwind and the new pulse animation
  const customStyles = (
    <style jsx global>{`
        .text-custom-primary { color: ${PRIMARY_COLOR}; }
        .bg-custom-primary { background-color: ${PRIMARY_COLOR}; }
        .bg-custom-accent { background-color: ${ACCENT_COLOR}; }
        .focus\\:border-custom-primary:focus { border-color: ${PRIMARY_COLOR}; }
        .hover-bg-accent:hover { background-color: ${ACCENT_COLOR}; }

        /* Keyframes for the glowing pulse effect */
        @keyframes glowing-pulse {
            0% { box-shadow: 0 0 0 0 rgba(0, 212, 187, 0.7); }
            70% { box-shadow: 0 0 0 10px rgba(0, 212, 187, 0); }
            100% { box-shadow: 0 0 0 0 rgba(0, 212, 187, 0); }
        }

        .animate-glowing-pulse {
            animation: glowing-pulse 2s infinite;
        }
    `}</style>
  );

  return (
    <>
      {customStyles}
      {/* Floating Widget Container - Responsive Positioning */}
      {/* Mobile: bottom-left (bottom-6 left-6). Desktop: middle-right (sm:top-1/2 sm:-translate-y-1/2 sm:right-6) */}
      <div 
        className="fixed bottom-6 left-6 z-40 sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto sm:right-6 sm:left-auto"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Desktop: Options slide out vertically from the right. Mobile: Options pop up vertically from the bottom-left. */}
        <div className="flex flex-col items-start md:items-end"> 
          
          {/* Vertical Options List (Desktop) */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate={isHovered ? "visible" : "hidden"}
            // On desktop (sm+), options are positioned above the button (items-end for right-alignment)
            className="hidden sm:block space-y-2 mb-3" 
          >
            <VerticalOptionButton 
              label="Cab" 
              Icon={FaCar} 
              onClick={() => handleServiceClick("Cab")}
              variants={itemVariants}
            />
            <VerticalOptionButton 
              label="Hotel" 
              Icon={FaBed} 
              onClick={() => handleServiceClick("Hotel")}
              variants={itemVariants}
            />
            <VerticalOptionButton 
              label="Flight" 
              Icon={FaPlane} 
              onClick={() => handleServiceClick("Flight")}
              variants={itemVariants}
            />
          </motion.div>

          {/* Main Booking Button (Mobile & Desktop) */}
          <motion.button
            onClick={() => { 
                // Toggle options menu on mobile click
                if (window.innerWidth < 640) { 
                    setIsHovered(!isHovered); 
                }
            }}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 animate-glowing-pulse relative"
            style={{ backgroundColor: ACCENT_COLOR }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {/* The icon now includes the glowing pulse animation via the class */}
            <FaBookOpen className="text-2xl text-white z-10" />
            <span className="sr-only">Booking Menu</span>
          </motion.button>

          {/* Mobile-Specific Menu - Positioned above the button on the left */}
          <AnimatePresence>
            {window.innerWidth < 640 && isHovered && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-16 left-0 flex flex-col space-y-2" // Changed 'right-0' to 'left-0'
                >
                    <VerticalOptionButton 
                        label="Cab" 
                        Icon={FaCar} 
                        onClick={() => handleServiceClick("Cab")}
                    />
                    <VerticalOptionButton 
                        label="Hotel" 
                        Icon={FaBed} 
                        onClick={() => handleServiceClick("Hotel")}
                    />
                    <VerticalOptionButton 
                        label="Flight" 
                        Icon={FaPlane} 
                        onClick={() => handleServiceClick("Flight")}
                    />
                     <motion.button
                        onClick={() => setIsHovered(false)}
                        className="w-full px-4 py-2 whitespace-nowrap flex items-center justify-end space-x-3 text-white font-medium text-xs rounded-lg transition-colors duration-300 shadow-md"
                        style={{ backgroundColor: PRIMARY_COLOR }}
                    >
                        <FaTimes className="text-lg"/>
                        <span>Close</span>
                    </motion.button>
                </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Renderer */}
      <AnimatePresence>
        {selectedService && (
          <InquiryModal service={selectedService} onClose={closeModal} />
        )}
      </AnimatePresence>
    </>
  );
}