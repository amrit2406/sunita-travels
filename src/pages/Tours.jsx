import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUserFriends,
  FaRupeeSign,
  FaStar,
  FaCheck,
  FaArrowRight,
  FaLeaf,
  FaUsers,
  FaShieldAlt,
  FaMagic,
  FaCompass,
} from "react-icons/fa";
import PopularTours from "../components/home/PopularTours";
import PopularTours2 from "../components/home/PopularTours2";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";

const packages = [
  {
    name: "Mystic Sikkim Adventure",
    location: "Sikkim",
    duration: "7 Days / 6 Nights",
    price: "₹25,000",
    rating: 4.8,
    highlights: [
      "Gangtok city tour",
      "Visit Tsomgo Lake & Baba Mandir",
      "Nathula Pass Adventure",
      "Yumthang Valley Day trip",
    ],
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Sundarbans Wildlife Escape",
    location: "Sundarbans",
    duration: "4 Days / 3 Nights",
    price: "₹16,500",
    rating: 4.7,
    highlights: [
      "Sundarbans Tiger Reserve",
      "Mangrove cruise",
      "Village walk experiences",
      "Bird & wildlife watching",
    ],
    image:
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Darjeeling Himalayan Sojourn",
    location: "Darjeeling",
    duration: "5 Days / 4 Nights",
    price: "₹19,500",
    rating: 4.9,
    highlights: [
      "Heritage Toy Train ride",
      "Tiger Hill sunrise",
      "Tea garden exploration",
      "Himalayan Mountaineering Institute",
    ],
    image:
      "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=700&q=80",
  },
];

const whyTravelWithUs = [
  {
    icon: <FaUsers className="text-teal-600 text-xl" />,
    title: "Local Expert Guides",
    description:
      "Knowledgeable local guides who bring destinations to life with authentic insights.",
  },
  {
    icon: <FaLeaf className="text-teal-600 text-xl" />,
    title: "Meticulously Curated",
    description:
      "Thoughtfully designed itineraries that balance adventure, culture, and relaxation.",
  },
  {
    icon: <FaShieldAlt className="text-teal-600 text-xl" />,
    title: "24/7 Traveler Support",
    description:
      "Round-the-clock assistance to ensure your journey is safe and seamless.",
  },
  {
    icon: <FaMagic className="text-teal-600 text-xl" />,
    title: "Customizable Experiences",
    description:
      "Tailor-made journeys that match your interests, pace, and preferences.",
  },
];

export default function ToursPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* Page Hero */}
      <section className="relative pt-36 pb-24 bg-gradient-to-br from-teal-50 via-white to-emerald-50 overflow-hidden">
        {/* Decorative Background Blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/25 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-emerald-200/25 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          {/* Label */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-5 py-2 rounded-full mb-8 border border-teal-200 shadow-sm">
            <FaCompass className="text-teal-600" />
            FEATURED TOURS
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">
            Discover Our{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Signature Tours & Packages
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the very best of <strong>Odisha</strong> and{" "}
            <strong>India</strong> — from serene beaches and ancient temples to
            lush hills and cultural escapes. Each itinerary is carefully
            designed to blend comfort, authenticity, and discovery.
          </p>

          {/* Decorative Divider */}
          <div className="mt-10 flex justify-center">
            <div className="h-1.5 w-28 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full shadow-md"></div>
          </div>
        </div>

        {/* Optional Decorative Waves / Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
      </section>

      {/* Packages Grid */}
      <PopularTours showHeading={false} />
      <PopularTours2 />

      {/* Why Travel With Us */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            WHY CHOOSE US
          </div>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 leading-tight">
            Why Travel With{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Sunita Travels
            </span>
            ?
          </h2>

          <div className="w-28 h-1.5 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Content Section */}
        <motion.div
          className="bg-gradient-to-br from-white via-teal-50/40 to-emerald-50/50 rounded-3xl shadow-lg p-10 md:p-14 border border-teal-100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            {/* Left Content: Cards */}
            <div className="order-2 md:order-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyTravelWithUs.map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-md relative overflow-hidden"
                  whileHover={{ scale: 1.03 }}
                >
                  {/* Gradient Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-teal-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Icon */}
                  <div className="relative w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4 shadow-md">
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Right Image */}
            <motion.div
              className="order-1 md:order-2 flex justify-center"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                {/* Decorative Shapes */}
                <div className="absolute -top-8 -right-8 w-28 h-28 bg-teal-200/60 rounded-2xl transform rotate-12 z-0 blur-sm"></div>
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-emerald-200/60 rounded-2xl transform -rotate-12 z-0 blur-sm"></div>

                {/* Image */}
                <img
                  src="https://img.freepik.com/free-vector/flat-people-asking-questions_23-2148929673.jpg"
                  alt="Why Choose Sunita Travels"
                  className="w-full max-w-md h-auto object-cover rounded-2xl shadow-xl border-4 border-white relative z-10"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <WhatsAppFloatingButton />
    </main>
  );
}
