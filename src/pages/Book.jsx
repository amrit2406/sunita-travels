import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaCalendarAlt,
  FaUserFriends,
  FaPhoneAlt,
  FaEnvelope,
  FaInfoCircle,
  FaPaperPlane,
  FaCheckCircle,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";

export default function BookingPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    tour: "",
    start: "",
    travelers: 1,
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Build WhatsApp message
    const message = `Hello Sunita Travels,%0A
*New Booking Request*%0A
------------------------%0A
👤 Name: ${form.name}%0A
📞 Phone: ${form.phone}%0A
📧 Email: ${form.email}%0A
🗺️ Tour: ${form.tour}%0A
📅 Start Date: ${form.start}%0A
👥 Travelers: ${form.travelers}%0A
📝 Message: ${form.message || "N/A"}`;

    // WhatsApp number in international format (no +, no spaces)
    const whatsappNumber = "917752036737 "; // +91 9337124745

    // Redirect to WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");

    // Reset form
    setForm({
      name: "",
      phone: "",
      email: "",
      tour: "",
      start: "",
      travelers: 1,
      message: "",
    });
  };

  return (
    <main className="bg-white min-h-screen">
      {/* Booking Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-teal-50 to-white overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            BOOK YOUR JOURNEY
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Book Your{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Dream Getaway
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Whether it’s a relaxing escape, a cultural exploration, or an
            international holiday — book your next adventure with ease and
            confidence. Our team at Sunita Travels ensures a seamless, secure,
            and personalized booking experience.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <motion.div
              className="bg-white rounded-2xl shadow-sm p-8 md:p-10 border border-gray-100 transform transition-all duration-300 hover:-translate-y-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Book Your Adventure
              </h2>
              <p className="text-gray-600 mb-8">
                Fill in the details below to start your journey
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaUser /> Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none bg-white"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaPhoneAlt /> Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none bg-white"
                    />
                  </div>
                </div>

                {/* Email + Tour */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaEnvelope /> Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none bg-white"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2">
                      Tour / Package
                    </label>
                    <input
                      type="text"
                      name="tour"
                      required
                      value={form.tour}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none bg-white"
                    />
                  </div>
                </div>

                {/* Start Date + Travelers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaCalendarAlt /> Start Date
                    </label>
                    <input
                      type="date"
                      name="start"
                      required
                      value={form.start}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none bg-white"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-800 mb-2 flex items-center gap-1">
                      <FaUserFriends /> Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      name="travelers"
                      required
                      value={form.travelers}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none bg-white"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-800 mb-2">
                    Additional Details
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none resize-none bg-white"
                    rows="4"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-semibold py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Send via WhatsApp</span>
                  <FaPaperPlane />
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* Booking Assistance/Info */}
          <motion.div
            className="col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 h-full transform transition-all duration-300 hover:-translate-y-2">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center mb-4">
                  <FaInfoCircle className="text-white text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Need Assistance?
                </h3>
                <p className="text-gray-600 mt-2">Our team is here to help</p>
              </div>

              {/* Contact Options */}
              <div className="space-y-6">
                {/* Call */}
                <div className="bg-teal-50 rounded-xl p-5 shadow-sm border border-teal-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                      <FaPhoneAlt className="text-teal-600" />
                    </div>
                    <h4 className="font-bold text-gray-900">Call Us</h4>
                  </div>
                  <p className="text-gray-800 font-medium">+91 7752036737</p>
                  {/* <p className="text-gray-800 font-medium">+91 8456840041</p> */}
                  <p className="text-gray-600 text-sm mt-1">Mon-Sat: 9am-7pm</p>
                </div>

                {/* WhatsApp */}
                <div className="bg-teal-50 rounded-xl p-5 shadow-sm border border-teal-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                      <FaWhatsapp className="text-teal-600" />
                    </div>
                    <h4 className="font-bold text-gray-900">WhatsApp</h4>
                  </div>
                  <p className="text-gray-800 font-medium">+91 7752036737 </p>
                  {/* <p className="text-gray-800 font-medium">+91 8456840041</p>
                  <p className="text-gray-600 text-sm mt-1">Available 24/7</p> */}
                </div>

                {/* Email */}
                <div className="bg-teal-50 rounded-xl p-5 shadow-sm border border-teal-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                      <FaEnvelope className="text-teal-600" />
                    </div>
                    <h4 className="font-bold text-gray-900">Email Us</h4>
                  </div>
                  <p className="text-gray-800 font-medium break-words">
                    sunitatravelsbbsr@gmail.com
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    Response within 24 hours
                  </p>
                </div>
              </div>

              {/* FAQ */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3">
                  Frequently Asked Questions
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                      <FaCheckCircle className="text-white text-xs" />
                    </div>
                    <span className="text-gray-700">
                      Flexible payment & cancellation options
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                      <FaCheckCircle className="text-white text-xs" />
                    </div>
                    <span className="text-gray-700">
                      All bookings confirmed by email & phone
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                      <FaCheckCircle className="text-white text-xs" />
                    </div>
                    <span className="text-gray-700">
                      Support team helps with itinerary & travel docs
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <WhatsAppFloatingButton />
    </main>
  );
}
