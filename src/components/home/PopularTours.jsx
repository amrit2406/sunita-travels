import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import { Phone, ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { tours } from "../../data/Odtour";

const PopularTours = ({ showHeading = true }) => {
  // --- Green Theme Configuration ---
  const GREEN_ACCENT = "text-emerald-700";
  const GREEN_BG_LIGHT = "bg-emerald-100";
  const GREEN_BORDER_LIGHT = "border-emerald-200";
  const GREEN_GRADIENT = "bg-gradient-to-r from-teal-600 to-emerald-500";
  const GREEN_HOVER = "hover:bg-emerald-600";
  const SECTION_FROM_BG = "from-green-50"; // Light green background for the section
  const SECTION_TO_BG = "to-white";

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };
  // Duplicate tours so Swiper can loop properly
  const duplicatedTours = [...tours.odisha, ...tours.odisha];

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  // Tour Card Renderer - Updated to Green Theme
  const renderTourCard = (tour) => (
    <SwiperSlide key={tour.id}>
      <motion.div
        variants={itemVariants} // Added variants here for stagger effect
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="relative flex flex-col overflow-hidden rounded-3xl bg-zinc-50 shadow-sm hover:shadow-lg transition-all duration-500 border border-zinc-100 my-2"
      >
        {/* IMAGE SECTION */}
        <div className="relative h-64 w-full overflow-hidden">
          <img
            src={tour.img}
            alt={tour.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* gradient fade bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* Floating Label (Green Accent) */}
          <div
            className={`absolute top-4 left-4 bg-white/90 backdrop-blur-md text-xs font-semibold ${GREEN_ACCENT} uppercase px-3 py-1 rounded-full shadow-md border ${GREEN_BORDER_LIGHT}`}
          >
            {/* Added Days/Nights here for more utility, removed the generic category */}
            {tour.days}D / {tour.nights}N
          </div>
        </div>

        {/* CONTENT SECTION (Layered effect) */}
        <div className="relative -mt-10 mx-3 bg-white rounded-2xl p-6 shadow-sm z-10 border border-teal-200 hover:border-teal-600 transition-all duration-300 hover:shadow-teal-400">
          {/* Title */}
          <h3 className="text-xl font-bold text-zinc-900 leading-snug mb-2 group-hover:text-teal-700 transition-colors duration-300">
            {tour.name}
          </h3>

          {/* Route */}
          <div className="flex items-center gap-2 text-sm text-zinc-600 mb-4">
            <MapPin size={16} className="text-emerald-600" />
            <span>
              {tour.start} → {tour.end}
            </span>
          </div>

          {/* Description */}
          {tour.description && (
            <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3 mb-6">
              {tour.description}
            </p>
          )}

          {/* CTA Buttons (Green Themed) */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to={`/tour-package/${tour.id}`}
              className={`flex-1 flex items-center justify-center gap-2 ${GREEN_GRADIENT} text-white py-3 rounded-xl font-semibold shadow-lg shadow-emerald-500/30 ${GREEN_HOVER} transition-all duration-300`}
            >
              Explore <ArrowRight size={16} />
            </Link>

            <a
              href="tel:+919337124745"
              className={`flex-1 flex items-center justify-center gap-2 border border-zinc-300 text-zinc-700 py-3 rounded-xl font-semibold hover:border-emerald-600 hover:text-emerald-700 hover:shadow-md transition-all duration-300`}
            >
              <Phone size={16} /> Call
            </a>
          </div>
        </div>
      </motion.div>
    </SwiperSlide>
  );

  return (
    <section
      className={`bg-gradient-to-b ${SECTION_FROM_BG} via-white ${SECTION_TO_BG} text-zinc-900 py-16 px-6 sm:px-10 lg:px-20 relative overflow-hidden`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading (Optional) - Updated to Green Theme */}
        {showHeading && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="text-center mb-20 max-w-3xl mx-auto"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 leading-tight mb-4"
            >
              Odisha{" "}
              <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
                Tours
              </span>
            </motion.h2>

            <motion.div
              variants={itemVariants}
              // Green Divider
              className="w-24 h-[3px] bg-gradient-to-r from-teal-600 to-emerald-400 mt-3 mx-auto rounded-full"
            ></motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-zinc-600 font-light max-w-5xl mx-auto leading-relaxed"
            >
              Explore Odisha’s timeless charm — from sacred temples and golden
              beaches to tranquil lakes and tribal heartlands. Experience
              culture, spirituality, and nature in perfect harmony.
            </motion.p>
          </motion.div>
        )}

        {/* Odisha Tours - Updated to Green Theme */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          {/* <motion.h3
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold tracking-wide text-zinc-800 mb-8 text-left"
          >
            Odisha
            <div className="flex justify-start mt-3">
              <div className="w-8 h-1 bg-teal-600 rounded-full mr-1" />
              <div className="w-16 h-1 bg-emerald-400 rounded-full" />
            </div>
          </motion.h3> */}

          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 32 },
              1280: { slidesPerView: 4, spaceBetween: 16 },
            }}
            className="tour-swiper"
          >
            {duplicatedTours.map(renderTourCard)}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularTours;
