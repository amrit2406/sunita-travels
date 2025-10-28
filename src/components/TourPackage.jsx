// src/pages/PTPackage.jsx
import React from "react";
import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaClock,
  FaUsers,
  FaStar,
  FaArrowLeft,
  FaPhone,
  FaEnvelope,
  FaCheck,
  FaCompass,
} from "react-icons/fa";
import { toursData } from "../data/OdtPackage";

const whyBookWithUs = [
  "Expertly crafted itineraries by travel specialists",
  "Premium accommodations with authentic local experiences",
  "Small group sizes for personalized attention",
  "24/7 customer support during your journey",
  "Flexible booking and cancellation policies",
  "Best price guarantee",
];

export default function TourPackage() {
  const { tourId } = useParams(); // Only tourId now
  const navigate = useNavigate();

  // Search tour across all categories
  let tour;
  let tourCategory = "";
  for (const category in toursData) {
    const found = toursData[category].find((t) => t.id === tourId);
    if (found) {
      tour = found;
      tourCategory = category;
      break;
    }
  }

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-teal-50 to-white">
        <motion.div 
          className="max-w-xl text-center bg-white rounded-2xl shadow-sm p-8 border border-gray-100"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Tour not found</h2>
          <p className="text-gray-600 mb-6">We couldn't find that tour.</p>
          <div className="flex gap-3 justify-center">
            <motion.button
              onClick={() => navigate(-1)}
              className="px-4 py-2 rounded-md bg-gradient-to-r from-teal-600 to-emerald-500 text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Go Back
            </motion.button>
            <motion.button
              onClick={() => navigate("/")}
              className="px-4 py-2 rounded-md border border-gray-300 text-gray-700"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Home
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  const packages = tour.packages || [];

  const handleViewPackageDetails = (packageId) => {
    navigate(`/tour-details/${tour.id}/${packageId}`);
  };

  const handleCallNow = (packageName) => {
    alert(`Calling about ${packageName} package`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-white">
      {/* Hero Banner */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${tour.packages[0].img})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <motion.h1 
              className="text-3xl text-center md:text-5xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {tour.name}
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-12 px-6 sm:px-10 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Packages */}
          <div className="lg:w-2/3">
            <motion.div 
              className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Explore {tour.name} Packages
                </h2>
                <div className="flex items-center gap-3">
                  <motion.button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-teal-600 hover:text-teal-700 transition-colors"
                    whileHover={{ x: -5 }}
                  >
                    <FaArrowLeft />
                    <span>Back</span>
                  </motion.button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {packages.map((pkg) => (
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
                        src={pkg.img}
                        alt={pkg.name}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {pkg.name}
                        </h3>
                      </div>
                      
                      {/* Package Badge */}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-teal-800 text-xs font-medium px-3 py-1.5 rounded-full">
                        {pkg.days}D / {pkg.nights}N
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {pkg.description}
                      </p>

                      <div className="flex justify-between items-center mb-4 text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                          <FaMapMarkerAlt className="text-teal-600" />
                          <span>
                            {pkg.start} → {pkg.end}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <FaUsers className="text-teal-600" />
                          <span>Group Tour</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-bold text-teal-700">
                          {pkg.days} Days / {pkg.nights} Nights
                        </span>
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
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-3 py-1.5 rounded-full mb-4">
                <FaCompass className="text-teal-600" />
                WHY BOOK WITH US
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Why Book With Us?
              </h2>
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

            {/* Contact CTA */}
            <motion.div 
              className="bg-gradient-to-br from-teal-600 to-emerald-500 rounded-2xl shadow-sm p-6 text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-4">Get a Quotation?</h2>
              <p className="mb-6 text-teal-50">
                Contact us for a personalized quote and special offers for this
                tour.
              </p>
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
                    <p className="font-semibold">
                      info@easternindiatravels.com
                    </p>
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
          </div>
        </div>
      </div>
    </div>
  );
}