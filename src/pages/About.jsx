import React from "react";
import { motion } from "framer-motion";
import {
  FaCrown,
  FaMapMarkerAlt,
  FaUserTie,
  FaAward,
  FaLeaf,
  FaUsers,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import WhyChooseUs from "../components/home/Why";
import TravelGuides from "../components/home/TravelGuides";
import Faq2 from "../components/home/Faq 2";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-teal-50 to-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            <FaStar className="text-teal-600" />
            ESTABLISHED 2023
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Sunita Travels
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Since 2023, <strong>Sunita Travels</strong> has been curating
            exceptional travel experiences across{" "}
            <strong>Odisha, Eastern India, and the world</strong>. We bring
            together authentic local culture, seamless service, and personalized
            luxury — turning every journey into a story worth remembering.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Our Story & Stats */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image Section */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* Decorative Background Shapes */}
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-teal-200 rounded-lg transform rotate-12 z-0"></div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-200 rounded-lg transform -rotate-12 z-0"></div>

          <img
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=700&q=80"
            alt="Sunita Travels - Odisha Experiences"
            className="rounded-xl shadow-2xl object-cover w-full h-80 md:h-96 border-4 border-white relative z-10"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6 font-serif">
            Our Story
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full mb-8"></div>

          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Founded in <strong>2023</strong> in the heart of{" "}
            <strong>Odisha</strong>, Sunita Travels began with a simple dream —
            to showcase the cultural soul and natural beauty of{" "}
            <strong>India</strong> to the world. Over the years, we’ve grown
            into a trusted travel brand known for our personalized itineraries,
            authentic experiences, and seamless travel service.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Whether you’re exploring the golden beaches of Puri, the ancient
            temples of Bhubaneswar, or embarking on an international journey —
            we craft each trip with passion, precision, and a personal touch
            that makes every moment memorable.
          </p>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-6 mt-12">
            <motion.div
              className="text-center p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal-300 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <span className="text-4xl font-bold text-teal-700 block">2+</span>
              <span className="block text-gray-600 text-sm mt-1">
                Years Experience
              </span>
            </motion.div>

            <motion.div
              className="text-center p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal-300 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <span className="text-4xl font-bold text-teal-700 block">
                2500+
              </span>
              <span className="block text-gray-600 text-sm mt-1">
                Happy Travelers
              </span>
            </motion.div>

            <motion.div
              className="text-center p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal-300 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <FaAward className="text-teal-600 text-3xl mx-auto mb-2" />
              <span className="block text-gray-600 text-sm">
                Award Winning Service
              </span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Mission */}
          <motion.div
            className="relative bg-gradient-to-br from-white via-teal-50 to-emerald-50 rounded-2xl shadow-md p-10 border border-teal-100 hover:border-teal-300 transition-all duration-500 hover:shadow-xl group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Decorative Accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-teal-100/20 to-emerald-100/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center mb-6 shadow-md">
                <FaCrown className="text-white text-2xl" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                At <strong>Sunita Travels</strong>, our mission is to craft
                journeys that inspire, connect, and enrich. We aim to showcase
                the cultural depth, natural beauty, and heartfelt hospitality of{" "}
                <strong>Odisha</strong> and <strong>Eastern India</strong>
                while ensuring every traveler experiences comfort, authenticity,
                and care.
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            className="relative bg-gradient-to-br from-white via-teal-50 to-emerald-50 rounded-2xl shadow-md p-10 border border-teal-100 hover:border-teal-300 transition-all duration-500 hover:shadow-xl group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Decorative Accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/10 to-teal-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center mb-6 shadow-md">
                <FaMapMarkerAlt className="text-white text-2xl" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To become{" "}
                <strong>Eastern India’s most trusted travel brand</strong>,
                known globally for curating meaningful adventures — from the
                serene coasts of Odisha to the world’s most breathtaking
                destinations. We envision journeys that go beyond sightseeing,
                creating lifelong memories and deeper human connections.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sustainability & Responsibility */}
      <section className="max-w-6xl mx-auto px-6 py-20 mb-10 bg-gradient-to-br from-teal-50 via-white to-emerald-50 rounded-3xl shadow-md border border-teal-100">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Sustainability & Responsibility
          </h2>
          <div className="w-28 h-1.5 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full mx-auto"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
            At <strong>Sunita Travels</strong>, we believe that every journey
            should leave a positive footprint — on the planet, its people, and
            future generations.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Eco-Friendly Tours */}
          <motion.div
            className="flex-1 relative bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:border-teal-300 hover:shadow-xl transition-all duration-500 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-teal-100/10 to-emerald-100/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center mb-6 shadow-md">
                <FaLeaf className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Eco-Conscious Travel
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We champion <strong>eco-friendly tourism</strong> through
                responsible travel practices — minimizing waste, supporting
                green accommodations, and encouraging travelers to respect and
                preserve nature’s beauty across
                <strong> Odisha</strong> and beyond.
              </p>
            </div>
          </motion.div>

          {/* Community Engagement */}
          <motion.div
            className="flex-1 relative bg-white rounded-2xl shadow-sm p-8 border border-gray-100 hover:border-teal-300 hover:shadow-xl transition-all duration-500 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/10 to-teal-100/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center mb-6 shadow-md">
                <FaUsers className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Empowering Communities
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our journeys are designed to uplift{" "}
                <strong>local artisans</strong>,<strong>guides</strong>, and{" "}
                <strong>rural communities</strong>. We promote cultural
                preservation and ensure that tourism contributes directly to the
                regions and people who make each destination special.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <WhyChooseUs />
      <TravelGuides />
      <Faq2 />

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <motion.div
          className="relative overflow-hidden rounded-3xl shadow-xl p-10 md:p-16 bg-gradient-to-br from-teal-600 via-emerald-500 to-teal-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Subtle overlay glow effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-60"></div>

          {/* Main content */}
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-snug">
              Ready to{" "}
              <span className="text-teal-100">Discover Odisha & Beyond?</span>
            </h2>

            <p className="text-lg md:text-xl text-teal-50 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
              Let <strong>Sunita Travels</strong> craft your next unforgettable
              journey — from serene beaches and sacred temples of Odisha to
              breathtaking international escapes. Your adventure begins here.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-white text-teal-700 px-10 py-4 rounded-full font-bold text-lg 
          shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 group"
            >
              Start Your Journey
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300"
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
          </div>

          {/* Glow ring decoration */}
          <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-emerald-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-teal-400/20 rounded-full blur-3xl"></div>
        </motion.div>
      </section>

      <WhatsAppFloatingButton />
    </main>
  );
}
