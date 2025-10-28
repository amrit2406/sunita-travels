import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Minus,
  MessageCircleQuestion,
  Plane,
  MapPin,
  Globe,
  Compass,
} from "lucide-react";
import { Link } from "react-router-dom";

const faqData = [
  {
    question: "What is the best time to visit Odisha?",
    answer:
      "The ideal time to explore Odisha is from October to March. During these months, the weather is pleasant and perfect for sightseeing — from exploring the heritage temples of Bhubaneswar and Konark to enjoying the beaches of Puri and Chilika Lake’s migratory birds.",
  },
  {
    question: "Do you offer customized or tailor-made tour packages?",
    answer:
      "Yes! Sunita Travels specializes in creating personalized itineraries based on your interests, duration, and budget. Whether it’s a spiritual journey across Odisha, a scenic North East tour, or an international holiday, we curate experiences that fit you perfectly.",
  },
  {
    question:
      "Are your tours suitable for families, groups, and solo travelers?",
    answer:
      "Absolutely! Our tours are designed for all types of travelers — families with kids, friend groups, couples, and solo explorers. We ensure comfort, safety, and enjoyable activities for everyone, with flexible options for accommodations and transport.",
  },
  {
    question: "Do you provide international travel services as well?",
    answer:
      "Yes, apart from Odisha and all-India tours, we also organize international trips to popular destinations such as Thailand, Bali, Dubai, Singapore, and beyond. Our team handles flights, visas, hotels, and sightseeing to ensure a hassle-free experience.",
  },
  {
    question: "How can I book a tour with Sunita Travels?",
    answer:
      "Booking with us is simple! You can reach out through our website, WhatsApp, or by calling our travel experts. We’ll guide you through destinations, packages, and customization options before confirming your booking.",
  },
  {
    question: "What is your cancellation and refund policy?",
    answer:
      "We understand that plans can change. Sunita Travels offers flexible cancellation policies depending on the package and travel dates. Refunds and rescheduling options are available — just contact our support team for quick assistance.",
  },
];

export default function Faq2() {
  const [activeIndex, setActiveIndex] = useState(null);
  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Removed the column splitting logic

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-zinc-900 to-black text-white p-6 sm:p-10 lg:p-20 overflow-hidden">
      {/* Background glow elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-80 h-80 bg-teal-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"></div>
      </div>

      {/* Floating icons (animated softly) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute top-10 left-20 w-10 h-10 text-teal-500/20"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Plane className="w-full h-full" />
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-24 w-12 h-12 text-emerald-500/20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <MapPin className="w-full h-full" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-1/4 w-14 h-14 text-teal-500/20"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Globe className="w-full h-full" />
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-1/3 w-10 h-10 text-emerald-500/20"
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Compass className="w-full h-full" />
        </motion.div>
      </div>

      {/* Content wrapper */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header (remains the same) */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-900/40 to-emerald-900/40 text-teal-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-700/40">
            <MessageCircleQuestion className="text-teal-400" />
            Frequently Asked Questions
          </div>

          <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight text-white">
            We've Got{" "}
            <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Answers
            </span>
          </h2>

          <motion.div
            className="h-1.5 w-24 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto mt-4 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          />

          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Find quick answers to common questions. If you need more help, our
            travel experts are here to assist anytime.
          </p>
        </motion.div>

        {/* ------------------ UPDATED FAQ Structure ------------------ */}
        <motion.div
          className="max-w-5xl mx-auto space-y-6" // Center the single column and add spacing
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {faqData.map((item, index) => {
            // Map through the whole array directly
            const isActive = activeIndex === index;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group rounded-2xl overflow-hidden shadow-xl transition-all duration-300
                  ${
                    isActive
                      ? "border border-teal-500 bg-zinc-800/80 shadow-teal-500/20 ring-1 ring-teal-500"
                      : "border border-zinc-700/50 bg-zinc-900/40 hover:border-teal-500/60"
                  }`}
              >
                <button
                  onClick={() => toggleIndex(index)}
                  className={`w-full flex justify-between items-start px-6 md:px-8 py-5 text-left transition-colors duration-300 gap-4`}
                >
                  <span
                    className={`text-lg md:text-xl font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-teal-300 to-emerald-300 bg-clip-text text-transparent"
                        : "text-gray-100 hover:text-teal-300"
                    }`}
                  >
                    {item.question}
                  </span>
                  <div className="flex-shrink-0 p-1 rounded-full bg-zinc-700/50 border border-zinc-600">
                    {isActive ? (
                      <Minus className="text-teal-400 w-5 h-5" />
                    ) : (
                      <Plus className="text-teal-400 w-5 h-5" />
                    )}
                  </div>
                </button>

                {/* Framer Motion for Smooth Open/Close */}
                <motion.div
                  initial={false}
                  animate={{ height: isActive ? "auto" : 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className={`px-6 md:px-8 overflow-hidden ${
                    isActive ? "pb-6" : "pb-0"
                  }`}
                >
                  <p className="text-gray-400 text-base leading-relaxed border-t border-zinc-700/50 pt-4">
                    {item.answer}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA (remains the same) */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-500 
            text-white font-medium px-8 py-3.5 rounded-full shadow-md 
            hover:shadow-lg transition-all duration-300 transform 
            hover:-translate-y-1"
          >
            Still have questions? Contact us
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
