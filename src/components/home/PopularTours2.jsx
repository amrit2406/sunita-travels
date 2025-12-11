// DomesticTours.jsx
import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { tours } from "../../data/NEtour";

const DomesticTours = () => {
  const [openCard, setOpenCard] = useState(null);
  
  // Create refs for navigation buttons
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const toggleCard = (id) => {
    setOpenCard((prev) => (prev === id ? null : id));
  };

  const renderTourCard = (tour) => {
    const isOpen = openCard === tour.id;

    return (
      <SwiperSlide key={tour.id}>
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-3xl shadow-lg group cursor-pointer"
          onClick={() => toggleCard(tour.id)}
        >
          {/* BACKGROUND IMAGE */}
          <div className="relative h-80 w-full">
            <img
              src={tour.img}
              alt={tour.name}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 
                ${isOpen ? "scale-110" : "group-hover:scale-110"}`}
            />

            {/* Dark gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>

            {/* BOTTOM PANEL */}
            <div
              className={`absolute bottom-0 left-0 right-0 p-6 text-white transition-all duration-500
                transform ${
                  isOpen
                    ? "-translate-y-4"
                    : "translate-y-20 group-hover:-translate-y-4"
                }`}
            >
              <div
                className={`absolute inset-0 rounded-b-3xl transition-opacity duration-500 bg-gradient-to-t 
                  from-black/80 via-black/50 to-transparent
                  ${isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
              ></div>

              {/* CONTENT */}
              <div className="relative z-10">
                <h4
                  className={`text-2xl font-semibold mb-2 transition-colors 
                    ${isOpen ? "text-teal-300" : "group-hover:text-teal-300"}`}
                >
                  {tour.name}
                </h4>

                {/* DESCRIPTION */}
                <p
                  className={`text-sm text-gray-300 transition-opacity duration-500 
                    ${isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                >
                  Explore the beautiful {tour.end} with curated stays & experiences.
                </p>

                {/* BUTTONS */}
                <div
                  className={`flex justify-between items-center mt-4 transition-opacity duration-500 
                    ${isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                >
                  <Link
                    to={`/popular-tours/${tour.category}/${tour.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white text-teal-700 hover:bg-teal-100 transition"
                  >
                    View Tour <ArrowRight size={16} />
                  </Link>

                  <a
                    href="tel:+919338336867"
                    onClick={(e) => e.stopPropagation()}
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
  };

  return (
    <section className="relative bg-gradient-to-b from-emerald-50 via-white to-teal-50 py-16 px-6 sm:px-10 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight mb-4"
          >
            Domestic{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Tours
            </span>
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="w-28 h-[3px] bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mt-6 rounded-full"
          ></motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-4xl mx-auto mt-4"
          >
            Experience India like never before — curated getaways blending
            culture, comfort, and adventure.
          </motion.p>
        </motion.div>

        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 32 },
              1280: { slidesPerView: 4, spaceBetween: 16 }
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
            className="pb-12"
          >
            {[...tours.northeast, ...tours.northeast].map(renderTourCard)}
          </Swiper>

          {/* Custom Navigation Buttons */}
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
        </div>
      </div>
    </section>
  );
};

export default DomesticTours;