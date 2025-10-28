import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import images from assets folder
import otaiLogo from "../../assets/otoai.png";
import ecotourLogo from "../../assets/ecotour.jpeg";
import atoaiLogo from "../../assets/atoai.png";
import iataLogo from "../../assets/iata.png";
import ecoretreatLogo from "../../assets/ecoretreat.png";
import msmeLogo from "../../assets/msme.png";
import irctc from "../../assets/irctc.png";
import ministry from "../../assets/ministry.jpg";
import nidhi from "../../assets/nidhi.png";

const logos = [
  { id: 1, src: otaiLogo, alt: "OTAI" },
  { id: 2, src: ecotourLogo, alt: "Eco Tour Odisha" },
  { id: 3, src: atoaiLogo, alt: "Adventure Tour Operators" },
  { id: 4, src: iataLogo, alt: "IATA" },
  { id: 5, src: msmeLogo, alt: "MSME" },
  { id: 6, src: ecoretreatLogo, alt: "ecoretreat" },
  { id: 7, src: irctc, alt: "irctc" },
  { id: 8, src: nidhi, alt: "nidhi" },
  { id: 9, src: ministry, alt: "ministry" },
];

export default function LogoSlider() {
  const swiperRef = useRef(null);

  const slideNext = () => {
    if (swiperRef.current) swiperRef.current.slideNext();
  };

  const slidePrev = () => {
    if (swiperRef.current) swiperRef.current.slidePrev();
  };

  return (
    <section className="py-16 bg-gradient-to-br from-teal-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center px-4 relative z-10">
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            Our Partners
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">Industry Leaders</span>
          </h2>
          
          <div className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 mx-auto mt-4 rounded-full"></div>
          
          <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Partnering with top global travel organizations to deliver exceptional experiences
          </p>
        </motion.div> */}

        <motion.div
          className="relative mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Autoplay, Navigation]}
            spaceBetween={40}
            slidesPerView={2}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 5 },
            }}
            className="logo-swiper"
          >
            {logos.map((logo) => (
              <SwiperSlide key={logo.id}>
                <motion.div 
                  className="flex items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 h-32 transition-all duration-300 hover:shadow-md hover:border-teal-200"
                  whileHover={{ y: -5 }}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="max-h-16 w-auto object-contain transition-all duration-300 hover:scale-105"
                  />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows */}
          {/* <motion.button
            onClick={slidePrev}
            className="absolute top-1/2 left-0 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-md hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-200 z-10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="w-5 h-5 text-teal-700" />
          </motion.button>
          <motion.button
            onClick={slideNext}
            className="absolute top-1/2 right-0 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-md hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-200 z-10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="w-5 h-5 text-teal-700" />
          </motion.button> */}
        </motion.div>

        {/* Decorative Element */}
        <motion.div 
          className="mt-16 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-teal-300 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
}