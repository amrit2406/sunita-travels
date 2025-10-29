import React from "react";
import { motion } from "framer-motion";
import {
  FaPlaneDeparture,
  FaCompass,
  FaArrowRight,
  FaGlobeAmericas,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import bg from "../../assets/bg.mp4";

export default function HeroSection() {
  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        yoyo: Infinity,
      },
    },
  };

  return (
    <section className="relative flex items-center justify-center overflow-hidden ">
      {/* Background Elements */}
      {/* Background Video Section */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.8] contrast-110"
        >
          <source src={bg} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Ambient Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>

        {/* Overlay Gradient for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        className="absolute top-20 left-10 text-teal-400/30"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <FaGlobeAmericas className="text-6xl" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-10 text-green-400/30"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <FaCompass className="text-5xl" />
      </motion.div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-900/30 backdrop-blur-sm rounded-full border border-teal-500/30 mb-4"
          >
            <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
            <span className="text-teal-300 text-sm font-medium">
              Luxury Travel Experiences
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight mb-6 text-center sm:text-left"
          >
            <span className="block">Journey Beyond</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-emerald-500">
              Ordinary Horizons
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 font-light"
          >
            Sunita Travels crafts extraordinary journeys where{" "}
            <span className="text-white font-medium">discovery</span> meets{" "}
            <span className="text-white font-medium">unparalleled luxury</span>.
            Experience the world like never before.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-5 mt-14"
          >
            <motion.div variants={buttonVariants} whileHover="hover">
              <Link
                to="/booking"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>Begin Your Journey</span>
                <FaPlaneDeparture className="text-xl group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div variants={buttonVariants} whileHover="hover">
              <Link
                to="/destination"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg border-2 border-teal-400/50 text-teal-300 font-semibold rounded-xl hover:bg-teal-900/30 hover:border-teal-400 transition-all duration-300"
              >
                <span>Explore Destinations</span>
                <FaArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Decorative Line */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center mt-16"
          >
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-teal-400/50 to-transparent"></div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10"></div>
    </section>
  );
}
