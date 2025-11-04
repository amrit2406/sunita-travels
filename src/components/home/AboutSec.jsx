import React from "react";
import { motion } from "framer-motion";
import { FaBuilding, FaPlane, FaSmile, FaStar } from "react-icons/fa";

export default function AboutSection() {
  return (
    <section className="relative py-16 px-6 md:px-16 bg-gradient-to-br from-gray-900 via-zinc-900 to-black overflow-hidden text-white">
      {/* Background glow elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-900/40 to-emerald-900/40 text-teal-300 text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-teal-700/40">
            <FaStar className="text-teal-400" />
            About Us
          </div>

          <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight">
            Discover{" "}
            <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Unforgettable Journeys
            </span>
          </h2>

          <div className="w-24 h-1.5 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full"></div>

          <p className="text-lg text-gray-300">
            Sunita Travels curates exclusive experiences that awaken your soul,
            connecting you deeply with Eastern India's rich culture and
            breathtaking landscapes.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Every itinerary is carefully designed with passion and precision,
            offering you authentic moments with lasting memories. Embrace the
            adventure of a lifetime, wrapped in comfort and style.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
            {[
              {
                icon: <FaBuilding className="text-teal-400 text-3xl" />,
                value: "15+",
                label: "Years Experience",
              },
              {
                icon: <FaPlane className="text-teal-400 text-3xl" />,
                value: "2500+",
                label: "Happy Travelers",
              },
              {
                icon: <FaSmile className="text-teal-400 text-3xl" />,
                value: "100%",
                label: "Satisfaction",
              },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="bg-zinc-900/60 p-6 rounded-xl border border-zinc-700 text-center hover:border-teal-500 transition-all duration-300"
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
              >
                <div className="flex justify-center mb-3">{stat.icon}</div>
                <motion.span
                  className="text-3xl font-bold text-white block"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {stat.value}
                </motion.span>
                <span className="text-gray-400 text-sm block mt-1">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="https://img.freepik.com/free-photo/travel-concept-with-worldwide-landmarks_23-2149153263.jpg?t=st=1762170275~exp=1762173875~hmac=83c029ba91950ba70eceaf9a517dd5196e3d0b1c4c27b846e0d6550b318ea6d7&w=1480"
            alt="Travel Landscape"
            className="w-full object-cover h-[400px] lg:h-[500px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
