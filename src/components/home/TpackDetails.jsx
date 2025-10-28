import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaStar, FaClock, FaUsers, FaCheck, FaPhone, FaEnvelope, FaArrowLeft, FaCompass } from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";
import {tourDetails} from "../../data/Tpack";

const whyBookWithUs = [
  "Expertly crafted itineraries by travel specialists",
  "Premium accommodations with authentic local experiences",
  "Small group sizes for personalized attention",
  "24/7 customer support during your journey",
  "Flexible booking and cancellation policies",
  "Best price guarantee"
];

export default function TourDetailsPage() {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const tour = tourDetails[tourId] || tourDetails["darjeeling-odyssey"]; // Fallback to a default tour

  const handleViewPackageDetails = (packageId) => {
    // In a real app, this would navigate to package details page
    navigate(`/package/${packageId}`);
  };

  const handleCallNow = (packageName) => {
    // In a real app, this would trigger a call or open a contact form
    alert(`Calling about ${packageName} package`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-white">
      {/* Hero Banner */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${tour.heroImage})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <motion.h1 
              className="text-3xl md:text-5xl font-bold text-white text-center mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {tour.title}
            </motion.h1>
            <div className="w-24 h-1.5 mx-auto rounded-full bg-gradient-to-r from-teal-600 to-emerald-500"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-12 px-6 sm:px-10 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content - Explore Tour Packages */}
          <div className="lg:w-2/3">
            {/* Tour Packages Section */}
            <motion.div 
              className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Explore Tour Packages</h2>
                <motion.button 
                  onClick={() => navigate('/')}
                  className="flex items-center gap-2 text-teal-700 hover:text-teal-900 transition-colors"
                  whileHover={{ x: -5 }}
                >
                  <FaArrowLeft />
                  <span>Back to Tours</span>
                </motion.button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tour.packages.map((pkg) => (
                  <motion.div 
                    key={pkg.id} 
                    className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: pkg.id * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="relative">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      
                      {/* Tour Badge */}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-teal-800 text-xs font-medium px-3 py-1.5 rounded-full">
                        {pkg.days}D / {pkg.nights}N
                      </div>
                      
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {pkg.name}
                        </h3>
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {pkg.description}
                      </p>
                      
                      <div className="flex justify-between items-center mb-4 text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                          <FaMapMarkerAlt className="text-teal-600" />
                          <span>{pkg.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <FaUsers className="text-teal-600" />
                          <span>{pkg.members}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-3">
                        <motion.button 
                          onClick={() => handleViewPackageDetails(pkg.id)}
                          className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-medium py-2.5 px-4 rounded-full text-sm shadow-sm hover:from-teal-700 hover:to-emerald-600 hover:shadow-md transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          View Details
                        </motion.button>
                        <motion.button
                          onClick={() =>
                            (window.location.href = "tel:+919337124745")
                          }
                          className="flex-1 bg-white border border-teal-500 text-teal-700 font-medium py-2.5 px-4 rounded-full text-sm shadow-sm hover:bg-teal-50 transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Call Now
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:w-1/3">
            {/* Why Book With Us */}
            <motion.div 
              className="bg-gradient-to-br from-teal-50 to-white rounded-2xl shadow-sm p-6 mb-8 border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-teal-200">
                <FaCompass className="text-teal-600" />
                WHY BOOK WITH US
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Book With Us?</h2>
              
              <ul className="space-y-3">
                {whyBookWithUs.map((reason, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FaCheck className="text-white text-xs" />
                    </div>
                    <span className="text-gray-700">{reason}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            {/* CTA - Get a Quotation */}
            <motion.div 
              className="bg-gradient-to-br from-teal-600 to-emerald-500 rounded-2xl shadow-sm p-6 text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-4">Get a Quotation?</h2>
              <p className="mb-6 text-teal-50">Contact us for a personalized quote and special offers for this tour.</p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center">
                    <FaPhone />
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Call us now</p>
                    <p className="font-semibold">+91 9337124745</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Email us</p>
                    <p className="font-semibold">info@easternindiatravels.com</p>
                  </div>
                </div>
              </div>
              
              <motion.button
                onClick={() => (window.location.href = "tel:+919337124745")}
                className="mt-6 w-full bg-white text-teal-700 font-semibold py-3 px-6 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Request Callback
              </motion.button>
            </motion.div>
            
            {/* Price Box */}
            <motion.div 
              className="bg-white rounded-2xl shadow-sm p-6 mt-8 border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Tour Price</span>
                <span className="text-2xl font-bold text-teal-700">{tour.price}</span>
              </div>
              <p className="text-sm text-gray-500 mb-4">Based on double occupancy</p>
              <motion.button 
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-semibold py-3 px-6 rounded-full shadow-sm hover:from-teal-700 hover:to-emerald-600 hover:shadow-md transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book Now
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}