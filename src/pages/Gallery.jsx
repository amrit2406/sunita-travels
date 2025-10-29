import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaFilter,
  FaCompass,
} from "react-icons/fa";
import g1 from "../assets/o1.png";
import g2 from "../assets/o2.png";
import g3 from "../assets/o3.png";
import g4 from "../assets/o4.png";
import g5 from "../assets/i1.png";
import g6 from "../assets/i2.png";
import g7 from "../assets/i3.png";
import g8 from "../assets/i4.png";
import g9 from "../assets/in1.png";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";

const images = [
  { id: 1, src: g1, title: "Majestic Himalayas", category: "nature" },
  { id: 2, src: g2, title: "Cultural Festival", category: "culture" },
  { id: 3, src: g3, title: "Tea Gardens", category: "nature" },
  { id: 4, src: g4, title: "Ancient Temple", category: "heritage" },
  { id: 5, src: g5, title: "Wildlife Safari", category: "wildlife" },
  { id: 6, src: g6, title: "River Cruise", category: "adventure" },
  { id: 7, src: g7, title: "Local Cuisine", category: "culture" },
  { id: 8, src: g8, title: "Sunset View", category: "nature" },
  { id: 9, src: g9, title: "Traditional Dance", category: "culture" },
];

const categories = [
  { id: "all", name: "All Photos" },
  { id: "nature", name: "Nature" },
  { id: "culture", name: "Culture" },
  { id: "heritage", name: "Heritage" },
  { id: "wildlife", name: "Wildlife" },
  { id: "adventure", name: "Adventure" },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages =
    selectedCategory === "all"
      ? images
      : images.filter((img) => img.category === selectedCategory);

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
    <main className="bg-white min-h-screen">
      {/* Gallery Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-teal-50 to-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            <FaCompass className="text-teal-600" />
            TRAVEL MEMORIES
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Gallery
            </span>{" "}
            of Unforgettable Journeys
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            A glimpse into the vibrant moments captured during our tours — from
            the cultural treasures of Odisha to breathtaking international
            destinations. Every photo tells a story of discovery, joy, and
            timeless memories.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      {/* <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-teal-300 hover:text-teal-700"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </div>
      </section> */}

      {/* Image Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20 mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative overflow-hidden rounded-xl shadow-md group cursor-pointer transform transition-all duration-500 hover:-translate-y-2 hover:shadow-lg border border-gray-100"
              onClick={() => openLightbox(image, index)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="aspect-w-4 aspect-h-3 relative">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="text-white font-bold text-lg">
                    {image.title}
                  </h3>
                  <div className="mt-1 flex items-center text-teal-300 text-sm">
                    <FaSearch className="mr-1" />
                    <span>Click to view</span>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-teal-800 text-xs font-medium px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.category}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full p-3 transition-colors duration-300"
            aria-label="Close lightbox"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaTimes className="text-xl" />
          </motion.button>

          <motion.button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full p-3 transition-colors duration-300"
            aria-label="Previous image"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaChevronLeft className="text-xl" />
          </motion.button>

          <motion.button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full p-3 transition-colors duration-300"
            aria-label="Next image"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaChevronRight className="text-xl" />
          </motion.button>

          <motion.div
            className="max-w-5xl w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="max-h-[80vh] w-auto mx-auto rounded-lg shadow-2xl"
            />
            <div className="mt-6 text-center">
              <h3 className="text-white text-2xl font-bold">
                {selectedImage.title}
              </h3>
              <p className="text-teal-300 mt-1">
                {currentIndex + 1} of {filteredImages.length}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}

      <WhatsAppFloatingButton />
    </main>
  );
}
