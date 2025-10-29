import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import { MapPin, ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { tours } from "../../data/NEtour";

const DomesticTours = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  // ✅ Completely new card design
  const renderTourCard = (tour) => (
    <SwiperSlide key={tour.id}>
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-3xl shadow-lg group cursor-pointer"
      >
        {/* Background Image */}
        <div className="relative h-80 w-full">
          <img
            src={tour.img}
            alt={tour.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Diagonal Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-90"></div>

          {/* Badge */}
          {/* <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            <Clock size={12} className="inline-block mr-1 text-teal-600" />
            {tour.days}D / {tour.nights}N
          </div> */}

          {/* Hover Info Panel */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white transition-all duration-500 transform translate-y-28 group-hover:-translate-y-4">
            {/* Hover Overlay (appears when hovered) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-3xl"></div>

            {/* Content (text, buttons, etc.) */}
            <div className="relative z-10">
              <h4 className="text-2xl font-semibold mb-2 group-hover:text-teal-300 transition-colors">
                {tour.name}
              </h4>

              {/* <div className="flex items-center text-sm text-gray-300 mb-3">
                <MapPin size={14} className="mr-2 text-teal-400" />
                <span>
                  {tour.start} → {tour.end}
                </span>
              </div> */}

              <p className="text-sm text-gray-300 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                Experience the charm and beauty of {tour.end} with curated
                stays, local flavors, and cultural escapes.
              </p>

              {/* CTA Buttons */}
              <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <Link
                  to={`/popular-tours/${tour.category}/${tour.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white text-teal-700 hover:bg-teal-100 transition"
                >
                  View Tour <ArrowRight size={16} />
                </Link>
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
  );

  return (
    <section className="relative bg-gradient-to-b from-emerald-50 via-white to-teal-50 py-16 px-6 sm:px-10 lg:px-20 overflow-hidden">
      {/* Soft Glows */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-200/30 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-200/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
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
            culture, comfort, and adventure for the modern traveler.
          </motion.p>
        </motion.div>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 32 },
            1280: { slidesPerView: 4, spaceBetween: 16 },
          }}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          className="pb-12"
        >
          {[...tours.northeast, ...tours.northeast].map(renderTourCard)}
        </Swiper>

        {/* Nav Buttons */}
        {/* <div className="swiper-button-next !text-emerald-700 !bg-white !w-12 !h-12 !rounded-full !shadow-lg !border !border-emerald-200 after:!text-lg after:!font-bold hover:!bg-emerald-50 transition-all"></div>
        <div className="swiper-button-prev !text-emerald-700 !bg-white !w-12 !h-12 !rounded-full !shadow-lg !border !border-emerald-200 after:!text-lg after:!font-bold hover:!bg-emerald-50 transition-all"></div> */}
      </div>
    </section>
  );
};

export default DomesticTours;
