import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import { Phone, ArrowRight, ArrowLeft, MapPin } from "lucide-react";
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
        className="relative flex flex-col overflow-hidden rounded-3xl bg-zinc-50 shadow-sm transition-all duration-500 border border-zinc-100 my-2"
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
        </div>

        {/* CONTENT SECTION (Layered effect) */}
        <div className="relative -mt-10 mx-3 bg-white rounded-2xl p-6 shadow-sm z-10 border border-teal-200 hover:border-teal-600 transition-all duration-300 hover:shadow-teal-400">
          {/* Title */}
          <h3 className="text-xl font-bold text-zinc-900 leading-snug mb-6 group-hover:text-teal-700 transition-colors duration-300">
            {tour.name}
          </h3>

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
              href="tel:+919338336867"
              className={`flex-1 flex items-center justify-center gap-2 border border-zinc-300 text-zinc-700 py-3 rounded-xl font-semibold hover:border-emerald-600 hover:text-emerald-700 hover:shadow-md transition-all duration-300`}
            >
              <Phone size={16} /> Call
            </a>
          </div>
        </div>
      </motion.div>
    </SwiperSlide>
  );

  // Create refs for navigation buttons
  const prevRef = useRef(null);
  const nextRef = useRef(null);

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
              Explore Odisha's timeless charm — from sacred temples and golden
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
          className="relative"
        >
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
            navigation={true}
            onSwiper={(swiper) => {
              setTimeout(() => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;

                swiper.navigation.destroy();
                swiper.navigation.init();
                swiper.navigation.update();
              });
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            className="tour-swiper"
          >
            {duplicatedTours.map(renderTourCard)}
          </Swiper>

          {/* Custom Navigation Buttons - Responsive Design */}
          <button
            ref={prevRef}
            className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Previous slide"
          >
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button
            ref={nextRef}
            className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Next slide"
          >
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularTours;