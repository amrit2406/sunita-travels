import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar, FaGoogle } from "react-icons/fa";

const testimonials = [
  {
    name: "Manjunath Rao",
    time: "3 Days Ago",
    rating: 5,
    review:
      "We had an amazing 4-day trip with Siddhi Kalyani Holidays. The itinerary was well-planned, covering all the important and...",
    initials: "MR",
    color: "bg-teal-500",
  },
  {
    name: "Mahesh Patil",
    time: "4 Days Ago",
    rating: 5,
    review:
      "It was a wonderful experience for us. All your arrangements were up to the mark. All hotels and transportation arrange...",
    initials: "MP",
    color: "bg-emerald-500",
  },
  {
    name: "Sanjay",
    time: "3 Weeks Ago",
    rating: 5,
    review:
      "Our trip was superb, well organized and timed. Thoroughly covered all the holy pilgrimage sites of Jagannath Puri, near...",
    initials: "SA",
    color: "bg-teal-600",
  },
  {
    name: "Priya Sharma",
    time: "1 Week Ago",
    rating: 5,
    review:
      "Excellent service and support throughout the trip. Hotels and transportation were very comfortable and timely.",
    initials: "PS",
    color: "bg-emerald-600",
  },
  {
    name: "Rakesh Gupta",
    time: "2 Weeks Ago",
    rating: 5,
    review:
      "Amazing arrangements with proper planning. The staff was cooperative and made the journey hassle-free.",
    initials: "RG",
    color: "bg-teal-400",
  },
  {
    name: "Neha Verma",
    time: "5 Days Ago",
    rating: 5,
    review:
      "Great experience! All holy places were covered nicely with good accommodations and transport services.",
    initials: "NV",
    color: "bg-emerald-400",
  },
  {
    name: "Ajay Singh",
    time: "3 Weeks Ago",
    rating: 5,
    review:
      "Professional team, excellent itinerary, and very smooth travel experience. Highly recommended!",
    initials: "AS",
    color: "bg-teal-700",
  },
  {
    name: "Kavita Joshi",
    time: "1 Month Ago",
    rating: 5,
    review:
      "The entire trip was very well organized. Good hotels, clean transport, and amazing sightseeing arrangements.",
    initials: "KJ",
    color: "bg-emerald-700",
  },
  {
    name: "Vikram Patel",
    time: "2 Months Ago",
    rating: 5,
    review:
      "Outstanding planning and arrangements. All tours were smooth and memorable. Worth every penny spent.",
    initials: "VP",
    color: "bg-teal-800",
  },
];

function Testi2() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="relative py-16 px-4 bg-gradient-to-br from-teal-50 to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      {/* Decorative Quote Icons */}
      <div className="absolute top-20 left-10 text-teal-200 opacity-30">
        <FaQuoteLeft className="text-6xl transform rotate-180" />
      </div>
      <div className="absolute bottom-20 right-10 text-emerald-200 opacity-30">
        <FaQuoteLeft className="text-6xl" />
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <motion.div variants={itemVariants} className="inline-block bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            TESTIMONIALS
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mb-6 leading-tight"
          >
            What Our <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">Travelers Say</span>
          </motion.h2>
          
          <motion.div 
            variants={itemVariants}
            className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 mx-auto mt-4 rounded-full"
          ></motion.div>
          
          <motion.p 
            variants={itemVariants}
            className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Real experiences from real travelers who choose Eastern India Travels for their journey
          </motion.p>
        </motion.div>
        
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-16"
        >
          <a
            href="https://www.google.com/search?q=sunita+travels&rlz=1C1YTUH_enIN977IN981&oq=Sunita+Travels&gs_lcrp=EgZjaHJvbWUqBwgAEAAYgAQyBwgAEAAYgAQyDQgBEC4YrwEYxwEYgAQyBwgCEAAYgAQyCAgDEAAYFhgeMggIBBAAGBYYHjIICAUQABgWGB4yCAgGEAAYFhgeMggIBxAAGBYYHjIICAgQABgWGB4yCAgJEAAYFhge0gEJNDcxNmowajE1qAIIsAIB8QUUNNe8DRjU3PEFFDTXvA0Y1Nw&sourceid=chrome&ie=UTF-8#lrd=0x3a19a7890dbe3117:0x6824f462b629a32f,1,,,,"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-teal-200"
          >
            <FaGoogle className="text-teal-600 mr-3 text-xl" />
            <span className="font-semibold text-gray-800">Google Rating</span>
            <div className="ml-3 flex items-center">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400" />
              ))}
            </div>
            <span className="ml-3 text-gray-600">4.9 (100+ reviews)</span>
          </a>
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pb-16 testimonial-swiper"
          >
            {testimonials.map((testi, index) => (
              <SwiperSlide key={index}>
                <motion.div variants={itemVariants} className="h-full">
                  <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 h-full flex flex-col hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center mb-4">
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold mr-4 ${testi.color} shadow-md`}
                      >
                        {testi.initials}
                      </div>
                      <div>
                        <h5 className="font-bold text-gray-900">{testi.name}</h5>
                        <p className="text-sm text-gray-500">{testi.time}</p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      {[...Array(testi.rating)].map((_, i) => (
                        <FaStar key={i} className="inline text-yellow-400 mr-0.5" />
                      ))}
                    </div>
                    
                    <p className="text-gray-600 text-sm flex-grow">{testi.review}</p>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <FaQuoteLeft className="text-teal-200 text-xl" />
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom Navigation Buttons */}
          <div className="swiper-button-next !text-teal-700 !bg-white/90 !w-12 !h-12 !rounded-full !shadow-md !border !border-teal-200 after:!text-lg after:!font-semibold"></div>
          <div className="swiper-button-prev !text-teal-700 !bg-white/90 !w-12 !h-12 !rounded-full !shadow-md !border !border-teal-200 after:!text-lg after:!font-semibold"></div>
        </motion.div>
      </div>
    </div>
  );
}

export default Testi2;