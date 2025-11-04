import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Facebook,
  Instagram,
  Twitter,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/st-logo.png";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Tours & Packages", href: "/tours" },
  { name: "International", href: "/destination" },
  { name: "Gallery", href: "/gallery" },
  { name: "Blogs", href: "/blog" },
  { name: "Contact", href: "/contact" },
  {
    name: "Book Now",
    href: "/booking",
    style:
      "bg-gradient-to-r from-teal-600 to-emerald-500 text-white px-5 py-2.5 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Topbar */}
      <div className="hidden md:block w-full bg-gradient-to-r from-teal-800 to-emerald-700 text-white text-sm py-2 px-6 fixed top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left: Contact Info */}
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>sunitatravelsbbsr@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 7752036737</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>A-36, Ruchika Market Near RBI Colony Baramunda Bhubaneswar</span>
            </div>
          </div>

          {/* Right: Social Media */}
          <div className="flex gap-4">
            {/* <a
              href="https://www.facebook.com/people/Eastern-India-Travels/61567136137827/?sk=grid"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-200 transition-colors duration-300"
            >
              <Facebook className="w-5 h-5" />
            </a> */}
            <a
              href="https://www.instagram.com/sunita_travels_odisha?igsh=MWZtOTdtajV1b3N1eQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-200 transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="fixed w-full z-40 bg-white shadow-sm mt-0 md:mt-9 backdrop-blur-sm bg-white/90">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Eastern India Travels Logo"
              className="w-24 h-20 object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={
                  link.style
                    ? link.style
                    : "text-gray-700 font-medium hover:text-teal-700 transition-colors duration-300"
                }
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="text-gray-800 text-3xl" />
            ) : (
              <Menu className="text-gray-800 text-3xl" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-lg py-4 px-6 rounded-b-lg border-t border-gray-100"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={
                    link.style
                      ? link.style + " w-fit"
                      : "text-gray-700 font-medium hover:text-teal-700 transition-colors duration-300 py-2"
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Spacer to prevent content overlap */}
      <div className="md:h-28 h-20"></div>
    </>
  );
}