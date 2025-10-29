import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaUsers,
  FaCompass,
  FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { tours } from "../../data/Tour";

// Accept a prop 'showHeading' which defaults to true
export default function PremiumToursSection({ showHeading = true }) {
  const navigate = useNavigate();

  // Duplicate tours array to create enough slides for smooth looping
  const duplicatedTours = [...tours, ...tours, ...tours]; // Creates 12 slides (3 sets of 4)

  return (
    <section className="bg-gradient-to-b from-teal-50 to-white py-16 px-6 sm:px-10 lg:px-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header - Conditionally rendered based on the showHeading prop */}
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

        {/* Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          loopedSlides={tours.length} // Set to original tours count
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4, spaceBetween: 16 },
          }}
          className="premium-tours-swiper"
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
        >
          {duplicatedTours.map((tour, index) => (
            <SwiperSlide key={`${tour.title}-${index}`}>
              <motion.div
                className="group relative overflow-hidden rounded-3xl shadow-lg cursor-pointer border border-gray-100 bg-white hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 h-full flex flex-col"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                {/* Image Section */}
                <div className="relative h-80 w-full overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Base Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-90"></div>

                  {/* Badge */}
                  {/* <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-md z-10">
                    {tour.days}D / {tour.nights}N
                  </div> */}

                  {/* Hover Info Panel */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transition-all duration-500 transform translate-y-28 group-hover:-translate-y-4">
                    {/* Hover Overlay (appears on hover) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-3xl"></div>

                    {/* Content (text, buttons, etc.) */}
                    <div className="relative z-10">
                      <h4 className="text-2xl font-semibold mb-2 group-hover:text-teal-300 transition-colors">
                        {tour.title}
                      </h4>

                      {/* <div className="flex items-center text-sm text-gray-300 mb-3">
                        <FaMapMarkerAlt className="mr-2 text-teal-400" />
                        <span>
                          {tour.start} → {tour.end}
                        </span>
                      </div> */}

                      <p className="text-sm text-gray-300 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {tour.description}
                      </p>

                      {/* CTA Buttons */}
                      <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <motion.button
                          onClick={() => navigate(`/packages/${tour.id}`)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white text-teal-700 hover:bg-teal-100 transition"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          View Details <FaArrowRight size={14} />
                        </motion.button>
                        <a
                          href="tel:+9182496 20746"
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
          ))}
        </Swiper>

        {/* Custom Swiper Styles */}
        <style jsx>{`
          .premium-tours-swiper .swiper-pagination-bullet {
            background-color: #0d9488;
            opacity: 0.5;
          }
          .premium-tours-swiper .swiper-pagination-bullet-active {
            background-color: #0d9488;
            opacity: 1;
          }
          .premium-tours-swiper .swiper-button-next,
          .premium-tours-swiper .swiper-button-prev {
            color: #0d9488;
            background-color: white;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            top: 50%; /* Center vertically */
            transform: translateY(-50%);
          }
          .premium-tours-swiper .swiper-button-next:after,
          .premium-tours-swiper .swiper-button-prev:after {
            font-size: 16px;
            font-weight: bold;
          }
        `}</style>
      </div>
    </section>
  );
}
