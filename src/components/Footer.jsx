import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    arrival: "",
    departure: "",
    adults: "",
    children: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = "919337124745";
    const message = encodeURIComponent(
      `Booking Request:
        Name: ${form.name}
        Email: ${form.email}
        Phone: ${form.number}
        Arrival: ${form.arrival}
        Departure: ${form.departure}
        Adults: ${form.adults}
        Children: ${form.children}
        Message: ${form.message}`
    );

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    const whatsappUrl = isMobile
      ? `whatsapp://send?phone=${phoneNumber}&text=${message}`
      : `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-950 text-white py-16 px-6 sm:px-10 lg:px-20 relative overflow-hidden">
      {/* Background radial gradients */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-teal-400 opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-emerald-400 opacity-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Left Column: Contact Info + Quick Links */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-teal-400 mb-4">
              Eastern India Travels
            </h3>
            <address className="space-y-4 not-italic text-gray-400">
              <div className="flex gap-3">
                <FaMapMarkerAlt className="text-teal-400 text-xl mt-1" />
                <span>
                  Plot no - 1934/6866, Kishan Nagar, Satya Vihar,{" "}
                  <br /> Rasulgarh, Bhubaneswar, Odisha 751010
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-teal-400 text-xl" />
                <span>info@easternindiatravels.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-teal-400 text-xl" />
                <span>+91 9337124745, +91 8456840041</span>
              </div>
            </address>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4 uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-amber-500 transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className="hover:text-amber-500 transition-colors duration-300"
                >
                  Tours
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-amber-500 transition-colors duration-300"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/destination"
                  className="hover:text-amber-500 transition-colors duration-300"
                >
                  Destination
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-amber-500 transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-amber-500 transition-colors duration-300"
                >
                  Blog
                </Link>
              </li>
            </ul>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://www.facebook.com/people/Eastern-India-Travels/61567136137827/?sk=grid"
                aria-label="Facebook"
                className="text-gray-500 hover:text-teal-400 transition-colors duration-300 text-xl"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.instagram.com/easternindiatravels/"
                aria-label="Instagram"
                className="text-gray-500 hover:text-teal-400 transition-colors duration-300 text-xl"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Middle Columns: Tour Packages */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-8 text-gray-400">
          <div>
            <h4 className="text-lg font-semibold text-white mb-2">Odisha</h4>
            <p className="flex flex-col gap-1">
              <Link
                to="/tour-package/devotional"
                className="hover:text-teal-400"
              >
                Devotional Tours
              </Link>
              <Link to="/tour-package/tribal" className="hover:text-teal-400">
                Tribal Tours
              </Link>
              <Link to="/tour-package/wild" className="hover:text-teal-400">
                Wildlife & Adventure Tours
              </Link>
              <Link to="/tour-package/senior" className="hover:text-teal-400">
                Senior Citizen Tours
              </Link>
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-2">
              North East (Sikkim & Darjeeling)
            </h4>
            <p className="flex flex-col gap-1">
              <Link
                to="/popular-tours/north-east/offbeat"
                className="hover:text-teal-400"
              >
                Offbeat & Scenic Excursion
              </Link>
              <Link
                to="/popular-tours/north-east/honeymoon"
                className="hover:text-teal-400"
              >
                Honeymoon Special Tours
              </Link>
              <Link
                to="/popular-tours/north-east/combo"
                className="hover:text-teal-400"
              >
                Northeast Combo Tours
              </Link>
              <Link
                to="/popular-tours/north-east/arunachal"
                className="hover:text-teal-400"
              >
                Arunchal Pradesh Tour
              </Link>
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-2">
              <Link to="/packages/assam" className="hover:text-teal-400">
                Assam
              </Link>
            </h4>
            <p>
              Wildlife <br /> Spiritual Tours <br /> Scenic Tours
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-2">
              <Link to="/packages/kolkata" className="hover:text-teal-400">
                Kolkata
              </Link>
            </h4>
            <p>
              City Tours <br /> Sundarban Tours <br /> Gangasagar Tours
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-2">
              <Link to="/packages/up" className="hover:text-teal-400">
                Uttar Pradesh
              </Link>
            </h4>
            <p>
              Varanasi <br /> Prayagraj <br /> Mathura <br /> Agra Tours
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-2">
              <Link to="/packages/vizag" className="hover:text-teal-400">
                Vizag
              </Link>
            </h4>
            <p>Vizag & Araku Valley Tours</p>
          </div>
        </div>

        {/* Right Column: Booking Form */}
        <motion.div 
          className="bg-gray-800 p-6 rounded-xl shadow-lg space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-4 uppercase">
            Booking Request
          </h3>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-teal-500 transition-colors"
          />
          <input
            type="tel"
            name="number"
            placeholder="Phone Number"
            value={form.number}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-teal-500 transition-colors"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-teal-500 transition-colors"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="arrival" className="text-sm text-gray-400 mb-1">
                Arrival Date
              </label>
              <input
                type="datetime-local"
                id="arrival"
                name="arrival"
                value={form.arrival}
                onChange={handleChange}
                className="px-3 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="departure" className="text-sm text-gray-400 mb-1">
                Departure Date
              </label>
              <input
                type="datetime-local"
                id="departure"
                name="departure"
                value={form.departure}
                onChange={handleChange}
                className="px-3 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-1 grid-cols-2 gap-4">
            <input
              type="number"
              name="adults"
              placeholder="No. of Persons"
              value={form.adults}
              onChange={handleChange}
              className="px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-teal-500 transition-colors"
            />
            <input
              type="number"
              name="children"
              placeholder="No. of Children"
              value={form.children}
              onChange={handleChange}
              className="px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-teal-500 transition-colors"
            />
          </div>
          <textarea
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-teal-500 transition-colors"
          />
          <motion.button
            onClick={handleWhatsAppClick}
            className="w-full bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaWhatsapp />
            Send via WhatsApp
          </motion.button>
        </motion.div>
      </div>

      <div className="mt-6 border-t border-gray-800 text-gray-500 text-center py-6 text-sm">
        <p>
          &copy; {new Date().getFullYear()} Eastern India Travels. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}