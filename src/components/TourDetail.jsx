import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, CheckCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import RelatedT from "./RelatedT";
import Testi2 from "./home/Testi2";
import { toursData } from "../data/OdtpDetails";

const TourDetails = () => {
  const { tourId, packageId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  // Find the tour across all regions
  let tour = null;
  let tourRegion = null;

  for (const region in toursData) {
    const foundTour = toursData[region].find((t) => t.id === tourId);
    if (foundTour) {
      tour = foundTour;
      tourRegion = region;
      break;
    }
  }

  // Get the specific package
  const pkg = tour?.packages?.[packageId];

  // Refs for scrolling to sections
  const overviewRef = useRef(null);
  const glanceRef = useRef(null);
  const itineraryRef = useRef(null);
  const galleryRef = useRef(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    arrivalDate: "",
    departureDate: "",
    persons: "",
    children: "",
    message: "",
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "919338336867 "; // Include country code (India: 91)

    // Build WhatsApp message
    const message = `
*New Tour Enquiry*
---------------------------------
👤 Name: ${formData.name}
📞 Phone: ${formData.number}
📧 Email: ${formData.email}
📅 Arrival Date: ${formData.arrivalDate}
📅 Departure Date: ${formData.departureDate}
👥 Persons: ${formData.persons}
👶 Children: ${formData.children}
📝 Message: ${formData.message || "N/A"}
---------------------------------
🌍 Tour: ${tour?.name || ""} - ${pkg?.name || ""}
  `;

    // Encode message for URL
    const whatsappURL = `https://wa.me/${9337124745}?text=${encodeURIComponent(
      message
    )}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

    // Optionally reset form
    setFormData({
      name: "",
      number: "",
      email: "",
      arrivalDate: "",
      departureDate: "",
      persons: "",
      children: "",
      message: "",
    });
  };

  // Scroll to section function
  const scrollToSection = (section) => {
    setActiveTab(section);
    const refs = {
      overview: overviewRef,
      glance: glanceRef,
      itinerary: itineraryRef,
      gallery: galleryRef,
    };

    if (refs[section]?.current) {
      const y =
        refs[section].current.getBoundingClientRect().top +
        window.scrollY -
        140; // adjust sticky height
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Effect to handle scroll and update active tab
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // match scrollToSection offset

      const sections = [
        { key: "overview", offset: overviewRef.current?.offsetTop },
        { key: "glance", offset: glanceRef.current?.offsetTop },
        { key: "itinerary", offset: itineraryRef.current?.offsetTop },
        { key: "gallery", offset: galleryRef.current?.offsetTop },
      ];

      let current = "overview"; // default
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offset && scrollPosition >= sections[i].offset) {
          current = sections[i].key;
        }
      }

      if (current !== activeTab) setActiveTab(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeTab]);

  if (!tour || !pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-teal-50 to-white">
        <motion.div 
          className="max-w-xl text-center bg-white rounded-2xl shadow-sm p-8 border border-gray-100"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Tour or package not found</h2>
          <p className="text-gray-600 mb-6">
            We couldn't find that tour or package.
          </p>
          <div className="flex gap-3 justify-center">
            <motion.button
              onClick={() => navigate(-1)}
              className="px-4 py-2 rounded-md bg-gradient-to-r from-teal-600 to-emerald-500 text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Go Back
            </motion.button>
            <motion.button
              onClick={() => navigate("/")}
              className="px-4 py-2 rounded-md border border-gray-300 text-gray-700"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Home
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-white text-gray-800 font-inter antialiased relative overflow-hidden">
      {/* Hero Banner */}
      <div className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-10000 hover:scale-110"
          style={{ backgroundImage: `url(${pkg.banner})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-800/60 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center z-10 px-4"
          >
            <h1
              className="text-2xl md:text-4xl font-bold mb-4 tracking-wide"
              style={{
                color: "#ffffff",
                textShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}
            >
              {tour.name} - {pkg.name}
            </h1>
            <div
              className="w-24 h-1.5 mx-auto rounded-full"
              style={{ backgroundColor: "#0d9488" }}
            ></div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative z-10 flex flex-col lg:flex-row gap-4">
        {/* Left Content */}
        <div className="w-full lg:w-2/3">
          {/* Sticky Tabs Navigation */}
          <div className="sticky top-20 z-30 bg-white/90 backdrop-blur-md rounded-xl shadow-sm mb-8 border border-teal-200">
            <div className="flex overflow-x-auto">
              <button
                onClick={() => scrollToSection("overview")}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === "overview"
                    ? "text-teal-900 bg-teal-100"
                    : "text-gray-600 hover:text-teal-800"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => scrollToSection("glance")}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === "glance"
                    ? "text-teal-900 bg-teal-100"
                    : "text-gray-600 hover:text-teal-800"
                }`}
              >
                Quick Glance
              </button>
              <button
                onClick={() => scrollToSection("itinerary")}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === "itinerary"
                    ? "text-teal-900 bg-teal-100"
                    : "text-gray-600 hover:text-teal-800"
                }`}
              >
                Itinerary
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === "gallery"
                    ? "text-teal-900 bg-teal-100"
                    : "text-gray-600 hover:text-teal-800"
                }`}
              >
                Gallery
              </button>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm overflow-hidden border border-teal-100">
            {/* Introduction */}
            <div
              ref={overviewRef}
              className="relative p-8 px-2 bg-gradient-to-br from-teal-50 via-emerald-50/30 to-white border-b border-teal-100"
            >
              {/* Left Teal Accent Line */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-teal-600 via-emerald-500 to-teal-400 rounded-r-full shadow-lg"></div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="pl-4"
              >
                {/* Heading */}
                <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                  <h2 className="text-3xl font-extrabold text-teal-700 flex items-center gap-3">
                    Overview
                  </h2>

                  <span className="text-sm font-medium px-5 py-2 rounded-full bg-teal-100 text-teal-800 border border-teal-300 shadow-sm">
                    {pkg.days} Days / {pkg.nights} Nights
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-700 text-lg md:text-md leading-relaxed p-2 transition-all duration-300">
                  {pkg.intro}
                </p>
              </motion.div>
            </div>

            {/* Quick Glance Section */}
            <section
              ref={glanceRef}
              className="relative bg-gradient-to-r from-teal-50 to-emerald-50 border-b border-teal-100"
            >
              <div className="max-w-6xl mx-auto p-8 px-6">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Heading */}
                  <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl font-extrabold tracking-tight text-teal-700 flex items-center">
                      <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
                        Quick Glance
                      </span>
                    </h2>
                    <span className="text-sm font-semibold px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 border border-teal-300 shadow-sm">
                      {pkg.shortItinerary.length} Days
                    </span>
                  </div>

                  {/* Items */}
                  <div className="flex flex-col gap-6">
                    {pkg.shortItinerary.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start p-6 rounded-2xl bg-white shadow-sm border border-teal-100 hover:shadow-lg hover:border-teal-400 transition-all duration-300"
                      >
                        {/* Number Badge */}
                        <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center mr-5 bg-gradient-to-br from-teal-100 to-emerald-100 border border-teal-300 shadow-inner">
                          <span className="font-bold text-teal-700 text-lg">
                            {idx + 1}
                          </span>
                        </div>

                        {/* Item Text */}
                        <p className="font-medium text-gray-800 text-base leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Pricing & Inclusions Section */}
            <section className="relative bg-gradient-to-r from-teal-50 to-emerald-50 border-b border-teal-100">
              <div className="max-w-4xl mx-auto p-8 px-6">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                >
                  {/* Cards in Column */}
                  <div className="flex flex-col gap-6">
                    {/* Price Includes */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-teal-100 hover:shadow-lg hover:border-teal-400 transition-all duration-300">
                      <h3 className="text-xl font-semibold text-teal-700 mb-4">
                        Price Includes
                      </h3>
                      <ul className="list-disc list-inside text-gray-700 space-y-2">
                        <li>Welcome drink on arrival (Non-alcoholic)</li>
                        <li>Well-appointed A/C Accommodation</li>
                        <li>Bed Tea and Breakfast on Paid Nights</li>
                        <li>
                          Transportation by well-conditioned Private AC Vehicle
                        </li>
                        <li>
                          Driver allowance, Toll Tax, Parking, and State Govt.
                          Tax
                        </li>
                        <li>
                          Railway Station / Airport Pick up and Drop and Hotel
                          Taxes
                        </li>
                      </ul>
                    </div>

                    {/* Price Excludes */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-teal-100 hover:shadow-lg hover:border-teal-400 transition-all duration-300">
                      <h3 className="text-xl font-semibold text-teal-700 mb-4">
                        Price Excludes
                      </h3>
                      <ul className="list-disc list-inside text-gray-700 space-y-2">
                        <li>
                          Any personal expenses Fees for Camera & Video Camera
                        </li>
                        <li>Monument entry fees, Boating & Guide charges</li>
                        <li>Porterage at hotels and airports</li>
                        <li>
                          Birthday Celebrations, tips, insurance & laundry
                        </li>
                        <li>Liquors, wine & telephone charges</li>
                        <li>
                          Air / Train fare and Any other which was not mentioned
                          in tour inclusion
                        </li>
                      </ul>
                    </div>

                    {/* Complementaries */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-teal-100 hover:shadow-lg hover:border-teal-400 transition-all duration-300">
                      <h3 className="text-xl font-semibold text-teal-700 mb-4">
                        Complementaries
                      </h3>
                      <ul className="list-disc list-inside text-gray-700 space-y-2">
                        <li>Jagannath Darshan by our Temple priest</li>
                        <li>Sanitizer</li>
                        <li>T-Shirt</li>
                        <li>One Entrance Fees (Optional)</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* What to Expect Section */}
            <section className="relative bg-gradient-to-r from-teal-50 to-emerald-50">
              <div className="max-w-6xl mx-auto p-8 px-6">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  {/* Heading */}
                  <h2 className="text-3xl font-extrabold mb-10 text-teal-700 flex items-center gap-3">
                    <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
                      What to Expect
                    </span>
                  </h2>

                  {/* Items */}
                  <div className="grid gap-4 md:grid-cols-2">
                    {pkg.expect.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start p-6 rounded-2xl bg-white shadow-sm border border-teal-100 hover:shadow-lg hover:border-teal-400 transition-all duration-300 group"
                      >
                        {/* Icon Badge */}
                        <div className="flex-shrink-0 mr-5">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-teal-100 to-emerald-100 border border-teal-300 shadow-inner transition-transform duration-300 group-hover:scale-110">
                            <svg
                              className="w-6 h-6 text-teal-700"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                        </div>

                        {/* Text */}
                        <p className="text-gray-800 text-md font-medium leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Detailed Itinerary */}
            <div
              ref={itineraryRef}
              className="p-8 px-6 bg-gradient-to-br from-emerald-50 to-teal-50"
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-3xl font-extrabold text-teal-700">
                    Detailed Itinerary
                  </h2>
                  <span className="text-sm font-semibold px-5 py-2 rounded-full bg-teal-100 text-teal-800 border border-teal-300 shadow-sm">
                    Day by Day
                  </span>
                </div>

                {/* Timeline */}
                <div className="relative pl-0 md:pl-10">
                  {/* Vertical Line */}
                  <div className="absolute hidden sm:block top-0 left-16 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 to-emerald-600"></div>

                  {/* Itinerary Items */}
                  <div className="space-y-10">
                    {pkg.itinerary.map((day, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        className="relative flex items-start gap-6"
                      >
                        {/* Day Badge */}
                        <div className="relative z-10 hidden sm:block">
                          <span className="w-12 h-12 flex items-center justify-center rounded-full text-white font-bold text-lg shadow-md bg-gradient-to-br from-teal-600 to-emerald-500">
                            {idx + 1}
                          </span>
                        </div>

                        {/* Card Content */}
                        <div className="flex-1 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-teal-100 hover:shadow-lg hover:border-teal-400 transition-all duration-300">
                          <h3 className="text-xl font-semibold text-teal-700 mb-2">
                            {day.day}
                          </h3>
                          <p className="text-gray-700 leading-relaxed">
                            {day.detail}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Gallery */}
            <div
              ref={galleryRef}
              className="p-8 px-6 bg-gradient-to-br from-emerald-50 via-teal-50 to-teal-100/20"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                  <h2 className="text-3xl font-extrabold text-teal-700 flex items-center gap-3">
                    Gallery
                  </h2>
                  <span className="text-sm font-semibold px-5 py-2 rounded-full bg-teal-100 text-teal-800 border border-teal-300 shadow-sm">
                    {pkg.gallery.length} Photos
                  </span>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pkg.gallery.map((img, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="relative group overflow-hidden rounded-2xl shadow-lg border border-teal-100 hover:border-teal-300 hover:shadow-xl transition-all duration-500"
                    >
                      {/* Image */}
                      <img
                        src={img}
                        alt={`gallery-${idx}`}
                        className="w-full h-60 object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-1/3">
          <div className="sticky top-32 space-y-8">
            {/* Back Button */}
            <motion.button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-teal-700 hover:text-teal-900 transition-colors font-medium"
              whileHover={{ x: -5 }}
            >
              <ArrowLeft size={16} />
              <span>Back to Packages</span>
            </motion.button>

            {/* Tour Information */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-teal-100">
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: "#0d9488" }}
              >
                Tour Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">
                    {pkg.days} Days / {pkg.nights} Nights
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Start Point:</span>
                  <span className="font-medium">{pkg.start}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">End Point:</span>
                  <span className="font-medium">{pkg.end}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Group Size:</span>
                  <span className="font-medium">Up to 12 people</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Best Time:</span>
                  <span className="font-medium">Oct - Mar</span>
                </div>
              </div>
            </div>

            {/* Plan Your Journey Form */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-teal-100">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
                <CheckCircle className="text-teal-600" />
                PLAN YOUR JOURNEY
              </div>
              
              <p className="text-center my-6">
                Call us:{" "}
                <a
                  href="tel:+918249620746"
                  className="text-teal-700 hover:underline"
                >
                  +91 8249620746
                </a>{" "}
                {/* /{" "}
                <a
                  href="tel:+918456840041"
                  className="text-teal-700 hover:underline"
                >
                  +91 8456840041
                </a>{" "} */}
                or fill the booking form below
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="number"
                    value={formData.number}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Arrival Date *
                  </label>
                  <input
                    type="date"
                    name="arrivalDate"
                    value={formData.arrivalDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Departure Date *
                  </label>
                  <input
                    type="date"
                    name="departureDate"
                    value={formData.departureDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Number of Persons *
                  </label>
                  <input
                    type="number"
                    name="persons"
                    value={formData.persons}
                    onChange={handleInputChange}
                    required
                    min="1"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Number of Children
                  </label>
                  <input
                    type="number"
                    name="children"
                    value={formData.children}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-medium rounded-lg hover:from-teal-700 hover:to-emerald-600 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Enquiry
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* <RelatedT /> */}
      <Testi2 />
    </div>
  );
};

export default TourDetails;