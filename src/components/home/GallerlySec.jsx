import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaImage,
  FaExpand,
  FaHeart,
  FaSearch,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaFilter,
  FaStar,
} from "react-icons/fa";
import g1 from "../../assets/o1.png";
import g2 from "../../assets/o2.png";
import g3 from "../../assets/o3.png";
import g4 from "../../assets/o4.png";
import g5 from "../../assets/i1.png";
import g6 from "../../assets/i2.png";
import g7 from "../../assets/i3.png";
import g8 from "../../assets/i4.png";
import g9 from "../../assets/g9.png";

const galleryImages = [
  { id: 1, src: g1, title: "Majestic Himalayas", category: "nature" },
  { id: 2, src: g2, title: "Cultural Festival", category: "culture" },
  { id: 3, src: g3, title: "Tea Gardens", category: "nature" },
  { id: 4, src: g4, title: "Ancient Temple", category: "heritage" },
  { id: 5, src: g5, title: "Wildlife Safari", category: "wildlife" },
  { id: 6, src: g6, title: "River Cruise", category: "adventure" },
  { id: 7, src: g7, title: "Local Cuisine", category: "culture" },
  { id: 8, src: g8, title: "Sunset View", category: "nature" },
  // { id: 9, src: g9, title: "Traditional Dance", category: "culture" }
];

const categories = [
  { id: "all", name: "All Photos" },
  { id: "nature", name: "Nature" },
  { id: "culture", name: "Culture" },
  { id: "heritage", name: "Heritage" },
  { id: "wildlife", name: "Wildlife" },
  { id: "adventure", name: "Adventure" },
];

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  const goToPrevious = () => {
    const newIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  const goToNext = () => {
    const newIndex = (currentIndex + 1) % filteredImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <section className="relative py-16 px-6 sm:px-10 lg:px-20 bg-gradient-to-br from-teal-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            <FaImage className="text-teal-600" />
            Travel Gallery
          </div>

          <h2 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 mb-4 leading-tight">
            Moments of{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Splendor
            </span>
          </h2>

          <motion.div
            className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 mx-auto mt-4 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          />

          <p className="mt-6 text-lg text-gray-600 max-w-4xl mx-auto">
            Relive the beauty of travel through a tapestry of unforgettable
            memories — each moment a reflection of Sunita Travels’ timeless
            journeys across Odisha, India, and beyond.
          </p>
        </motion.div>

        {/* Category Filters */}
        {/* <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-teal-300 hover:text-teal-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div> */}

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative group rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"
              onClick={() => openLightbox(image, index)}
              variants={{
                hidden: { opacity: 0, scale: 0.9, y: 30 },
                visible: { opacity: 1, scale: 1, y: 0 },
              }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-w-4 aspect-h-3 relative">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Image Title */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  {/* <h3 className="text-white font-semibold text-lg">
                    {image.title}
                  </h3> */}
                  <div className="mt-1 flex items-center text-teal-300 text-sm">
                    <FaSearch className="mr-1" />
                    <span>Click to view</span>
                  </div>
                </div>

                {/* Category Badge */}
                {/* <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-teal-800 text-xs font-medium px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.category}
                </div> */}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        {/* <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-teal-300 text-teal-700 font-medium rounded-full hover:bg-teal-50 transition-all duration-300">
            <FaFilter className="text-teal-600" />
            View All Photos
          </button>
        </motion.div> */}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close Button */}
            <motion.button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white bg-black/30 hover:bg-black/50 rounded-full p-3 z-10"
              aria-label="Close lightbox"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTimes className="text-xl" />
            </motion.button>

            {/* Navigation Buttons */}
            <motion.button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/30 hover:bg-black/50 rounded-full p-3 z-10"
              aria-label="Previous image"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronLeft className="text-xl" />
            </motion.button>

            <motion.button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/30 hover:bg-black/50 rounded-full p-3 z-10"
              aria-label="Next image"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronRight className="text-xl" />
            </motion.button>

            {/* Lightbox Content */}
            <motion.div
              className="max-w-5xl w-full text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-h-[80vh] w-auto mx-auto rounded-lg shadow-2xl"
              />
              <div className="mt-6">
                <h3 className="text-white text-2xl font-bold">
                  {selectedImage.title}
                </h3>
                <div className="flex items-center justify-center gap-4 mt-2">
                  <p className="text-teal-300">
                    {currentIndex + 1} of {filteredImages.length}
                  </p>
                  <div className="flex items-center text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="ml-0.5" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
