import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPaperPlane,
  FaClock,
  FaUser,
  FaAt,
  FaWhatsapp,
  FaCommentAlt,
} from "react-icons/fa";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState({
    name: false,
    email: false,
    message: false,
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFocus = (field) => setFocused({ ...focused, [field]: true });

  const handleBlur = (field) => {
    if (!form[field]) setFocused({ ...focused, [field]: false });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-teal-50 to-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            GET IN TOUCH
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Contact{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Sunita Travels
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Have a question or want to plan your next getaway? Reach out to our
            friendly team for personalized assistance with Odisha, India, and
            international travel experiences — we’re here to make your journey
            seamless and memorable.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Info + Form Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info Panel */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 transform transition-all duration-300 hover:-translate-y-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Our Location
                    </h3>
                    <p className="text-gray-600 mt-1">
                      A-36, Ruchika Market Near RBI Colony Baramunda Bhubaneswar
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <FaPhoneAlt className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Phone Number
                    </h3>
                    <p className="text-gray-600 mt-1">+91 9338336867</p>
                    <p className="text-gray-600 mt-1">+91 8249620746</p>
                    <p className="text-gray-600 mt-1">+91 7752036737</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <FaWhatsapp className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Whatsapp Number
                    </h3>
                    <p className="text-gray-600 mt-1">+91 9338336867 </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Email Address
                    </h3>
                    <p className="text-gray-600 mt-1">
                      sunitatravelsbbsr@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <h3 className="font-bold text-gray-900 text-lg mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  {/* <a
                    href="https://www.facebook.com/people/Eastern-India-Travels/61567136137827/?sk=grid"
                    className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 hover:bg-teal-600 hover:text-white transition-all duration-300 transform hover:scale-110"
                    aria-label="Facebook"
                  >
                    <FaFacebookF className="text-xl" />
                  </a> */}
                  <a
                    href="https://www.instagram.com/sunita_travels_odisha?igsh=MWZtOTdtajV1b3N1eQ=="
                    className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 hover:bg-teal-600 hover:text-white transition-all duration-300 transform hover:scale-110"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="text-xl" />
                  </a>
                </div>
              </div>
            </div>

            {/* <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 flex items-center justify-center flex-shrink-0">
                  <FaClock className="text-white text-xl" />
                </div>
                <h3 className="font-bold text-gray-900 text-xl">
                  Office Hours
                </h3>
              </div>
              <ul className="text-gray-600 space-y-2 pl-16">
                <li className="flex items-center">
                  <span className="font-medium">Monday - Saturday:</span>
                  <span className="ml-2">9:00 AM - 7:00 PM</span>
                </li>
                <li className="flex items-center">
                  <span className="font-medium">Sunday & Holidays:</span>
                  <span className="ml-2">Closed</span>
                </li>
              </ul>
            </div> */}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 transform transition-all duration-300 hover:-translate-y-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Send Us a Message
            </h2>
            <p className="text-gray-600 mb-8">
              Have questions? We'd love to hear from you.
            </p>

            {submitted && (
              <motion.div
                className="bg-green-50 text-green-800 text-center font-semibold p-4 rounded-lg mb-6 flex items-center justify-center gap-2 border border-green-200"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <FaPaperPlane />
                <span>Thank you! We'll be in touch soon.</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-500">
                  <FaUser />
                </div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus("name")}
                  onBlur={() => handleBlur("name")}
                  className="w-full pl-12 pr-4 py-4 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-none bg-white"
                />
              </div>

              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-500">
                  <FaAt />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus("email")}
                  onBlur={() => handleBlur("email")}
                  className="w-full pl-12 pr-4 py-4 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-none bg-white"
                />
              </div>

              <div className="relative">
                <div className="absolute left-4 top-5 text-teal-500">
                  <FaCommentAlt />
                </div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus("message")}
                  onBlur={() => handleBlur("message")}
                  className="w-full pl-12 pr-4 pt-4 pb-4 rounded-lg border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-none resize-none bg-white"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-semibold py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Send Message</span>
                <FaPaperPlane />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <motion.div
          className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Find Us on the Map
          </h2>
          <div className="rounded-xl overflow-hidden shadow-md h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.3680336434672!2d85.7912420750597!3d20.276998081190907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a7890dbe3117%3A0x6824f462b629a32f!2sSunita%20Tours%20%26%20Travels!5e1!3m2!1sen!2sin!4v1765178102233!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>
      </section>
      <WhatsAppFloatingButton />
    </main>
  );
}
