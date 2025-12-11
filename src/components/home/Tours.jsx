import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaUsers,
  FaCompass,
  FaArrowRight,
  FaArrowLeft,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { tours } from "../../data/Tour";

export default function PremiumToursSection({ showHeading = true }) {
  const navigate = useNavigate();
  
  // Create refs for navigation buttons
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // State to track mobile toggle
  const [openCard, setOpenCard] = useState(null);

  // Duplicate array for looping
  const duplicatedTours = [...tours, ...tours, ...tours];

  return (
    <section className="bg-gradient-to-b from-teal-50 to-white py-16 px-6 sm:px-10 lg:px-20 relative overflow-hidden">
      {/* Soft Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        {showHeading && (
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight mb-4">
              International{" "}
              <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
                Tours
              </span>
            </h2>

            <div className="flex items-center justify-center gap-4 my-6">
              <div className="h-1.5 w-16 bg-gradient-to-r from-transparent to-teal-500"></div>
              <div className="w-3 h-3 rounded-full bg-teal-500"></div>
              <div className="h-1.5 w-16 bg-gradient-to-l from-transparent to-emerald-500"></div>
            </div>

            <p className="mt-4 max-w-4xl mx-auto text-lg text-gray-600">
              Explore the world in style with bespoke itineraries designed for
              comfort, culture, and unforgettable global adventures.
            </p>
          </motion.div>
        )}

        {/* Swiper with Custom Navigation */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            loopedSlides={tours.length}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4, spaceBetween: 16 },
            }}
            className="premium-tours-swiper"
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
          >
            {duplicatedTours.map((tour, index) => {
              const isOpen = openCard === index;

              return (
                <SwiperSlide key={`${tour.title}-${index}`}>
                  <motion.div
                    onClick={() => setOpenCard(isOpen ? null : index)}
                    className="group relative overflow-hidden rounded-3xl shadow-lg cursor-pointer border border-gray-100 bg-white hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 h-full flex flex-col"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    {/* Image */}
                    <div className="relative h-80 w-full overflow-hidden">
                      <img
                        src={tour.image}
                        alt={tour.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-90"></div>

                      {/* Info Panel */}
                      <div
                        className={`
                          absolute bottom-0 left-0 right-0 p-6 text-white 
                          transition-all duration-500 transform
                          ${
                            isOpen
                              ? "-translate-y-4 opacity-100"
                              : "opacity-100 translate-y-20 lg:opacity-100 lg:translate-y-28 lg:group-hover:-translate-y-4"
                          }
                        `}
                      >
                        {/* Hover overlay */}
                        <div
                          className={`
                            absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent 
                            transition-opacity duration-500 rounded-b-3xl
                            ${isOpen ? "opacity-100" : "opacity-0 lg:group-hover:opacity-100"}
                          `}
                        ></div>

                        <div className="relative z-10">
                          {/* Title (ALWAYS VISIBLE) */}
                          <h4
                            className={`
                              text-2xl font-semibold mb-2 transition-colors text-white
                              ${isOpen ? "text-teal-300" : "lg:group-hover:text-teal-300"}
                            `}
                          >
                            {tour.title}
                          </h4>

                          {/* Description */}
                          <p
                            className={`
                              text-sm text-gray-300 mb-4 transition-opacity duration-500
                              ${isOpen ? "opacity-100" : "opacity-0 lg:group-hover:opacity-100"}
                            `}
                          >
                            {tour.description}
                          </p>

                          {/* Buttons */}
                          <div
                            className={`
                              flex justify-between items-center transition-all duration-500
                              ${isOpen ? "opacity-100" : "opacity-0 lg:group-hover:opacity-100"}
                            `}
                          >
                            <motion.button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/packages/${tour.id}`);
                              }}
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white text-teal-700 hover:bg-teal-100 transition"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              View Details <FaArrowRight size={14} />
                            </motion.button>

                            <a
                              href="tel:+919338336867"
                              className="inline-block px-4 py-2 text-sm font-medium rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 transition text-white"
                            >
                              Call Now
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button
            ref={prevRef}
            className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Previous slide"
          >
            <FaArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button
            ref={nextRef}
            className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            aria-label="Next slide"
          >
            <FaArrowRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* Swiper Styles */}
        <style jsx>{`
          .premium-tours-swiper .swiper-pagination-bullet {
            background-color: #0d9488;
            opacity: 0.5;
          }
          .premium-tours-swiper .swiper-pagination-bullet-active {
            background-color: #0d9488;
            opacity: 1;
          }
        `}</style>
      </div>
    </section>
  );
}