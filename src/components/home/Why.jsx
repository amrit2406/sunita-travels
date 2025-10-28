import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaHeadset, FaGlobeAsia, FaUserTie } from "react-icons/fa";

const reasons = [
  {
    icon: FaStar,
    title: "Unmatched Value & Quality",
    description:
      "Sunita Travels ensures you get the best travel experiences without compromising on quality or budget. Trusted by thousands for reliable journeys.",
  },
  {
    icon: FaHeadset,
    title: "Dedicated Local Support",
    description:
      "From planning to execution, our local experts are on-call 24/7 to provide immediate assistance, personalized tips, and peace of mind on the road.",
  },
  {
    icon: FaGlobeAsia,
    title: "True Regional Insight",
    description:
      "Specializing in destinations across India, we offer deep, authentic local knowledge to craft itineraries that reveal the soul of each region.",
  },
  {
    icon: FaUserTie,
    title: "Seamless Custom Itineraries",
    description:
      "Every journey is personalized. We meticulously design your trip—from flights to accommodation—to perfectly match your style and needs, hassle-free.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-white py-16 px-6 sm:px-10 lg:px-20 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0zNiAzNGMwLTIuMjA5LTEuNzktNC00LTRzLTQgMS43OTEtNCA0YzAgMi4yMDkgMS43OSA0IDQgNHM0LTEuNzkxIDQtNEM0MCAzNS43OTEgMzguMjA5IDM0IDM2IDM0em0wLTZjMS4xMDUgMCAyIC44OTUgMiAycy0uODk1IDItMiAyLTItLjg5NS0yLTJzLjg5NS0yIDItMnoiLz48L2c+PC9zdmc+')]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-serif tracking-tight leading-tight text-gray-900">
            Why Travel With Us?
          </h2>
          <motion.div
            className="h-1.5 w-28 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-5 rounded-full shadow-md"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          ></motion.div>
          <p className="mt-6 text-lg md:text-xl text-gray-600 font-light max-w-2xl mx-auto">
            We combine passion, expertise, and care to create unforgettable
            journeys that go beyond the ordinary.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8 }}
              className="group relative bg-white border border-gray-100 rounded-2xl p-8 shadow-lg 
       hover:shadow-xl hover:-translate-y-2 transition-all duration-500 ease-out overflow-hidden"
            >
              {/* Gradient background (behind content) */}
              <div
                className="absolute inset-0 bg-gradient-to-tr from-teal-50 to-emerald-50 
          opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 rounded-2xl"
              ></div>

              {/* Content container (above background) */}
              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center justify-center w-16 h-16 rounded-full 
            bg-gradient-to-br from-teal-500 to-emerald-600 mb-6 
            shadow-md group-hover:shadow-lg transition-all duration-500"
                >
                  <reason.icon className="text-3xl text-white" />
                </motion.div>

                {/* Title */}
                <h3
                  className="text-2xl font-bold mb-4 tracking-tight 
           text-gray-900 group-hover:text-teal-700 transition-colors duration-300"
                >
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-base leading-relaxed mb-6">
                  {reason.description}
                </p>

                {/* Decorative line */}
                <div
                  className="h-1.5 w-14 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full 
            group-hover:w-20 transition-all duration-500"
                ></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Decorative Element */}
        <motion.div
          className="mt-20 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-teal-300 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
}
