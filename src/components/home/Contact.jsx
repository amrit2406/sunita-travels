import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaComments, 
  FaPaperPlane, 
  FaClock, 
  FaWhatsapp,
  FaUser,
  FaAt,
  FaCommentAlt
} from "react-icons/fa";

export default function ContactUsSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState({ name: false, email: false, message: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFocus = (field) => {
    setFocused({ ...focused, [field]: true });
  };

  const handleBlur = (field) => {
    if (!formData[field]) setFocused({ ...focused, [field]: false });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="relative py-16 px-6 sm:px-10 lg:px-20 bg-gray-50 overflow-hidden">
      {/* No large background elements needed; the content itself will be the focus */}
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            <FaComments className="text-teal-600" />
            24/7 Support
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-gray-900 leading-tight">
            Dedicated Travel <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">Assistance</span>
          </h2>
          
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Use the form below or contact us directly using the details provided. We look forward to hearing from you!
          </p>
        </motion.div>
        
        {/* ------------------ FULL-WIDTH CONTACT BAR ------------------ */}
        <motion.div 
          className="w-full grid grid-cols-1 lg:grid-cols-3 rounded-2xl overflow-hidden shadow-2xl border border-gray-100"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Column 1: Contact Info (1/3 Width) */}
          <div className="bg-gradient-to-br from-teal-600 to-emerald-500 text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Direct Contact
              </h3>
              <p className="text-teal-100 leading-relaxed">
                Instant access to our dedicated support team via phone, WhatsApp, or office visit.
              </p>
            </div>

            <div className="space-y-6">
              
              {/* Phone */}
              <div className="flex items-start gap-4">
                <FaPhoneAlt className="text-2xl mt-1 text-teal-200 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-xl">Call</h4>
                  <a href="tel:+919337124745" className="text-teal-50 hover:text-white transition-colors block">
                    +91 9338336867
                  </a>
                  <a href="tel:+918249620746" className="text-teal-50 hover:text-white transition-colors block">
                    +91 8249620746
                  </a>
                  <a href="tel:+917752036737" className="text-teal-50 hover:text-white transition-colors block">
                    +91 7752036737
                  </a>
                </div>
              </div>
              {/* wp */}
              <div className="flex items-start gap-4">
                <FaWhatsapp className="text-2xl mt-1 text-teal-200 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-xl">WhatsApp</h4>
                  <a href="https://wa.me/919338336837" className="text-teal-50 hover:text-white transition-colors block">
                    +91 9338336837 
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <FaEnvelope className="text-2xl mt-1 text-teal-200 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-xl">Email Address</h4>
                  <a href="mailto:info@easternindiatravels.com" className="text-teal-50 hover:text-white transition-colors block">
                    sunitatravelsbbsr@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-2xl mt-1 text-teal-200 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-xl">Office Location</h4>
                  <p className="text-teal-50">
                    A-36, Ruchika Market Near RBI Colony Baramunda Bhubaneswar
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Column 2: Contact Form (2/3 Width) */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 lg:p-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Send a Quick Inquiry
            </h3>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              {submitted && (
                <motion.div 
                  className="bg-green-50 text-green-800 p-4 rounded-xl text-center font-semibold flex items-center justify-center gap-2 border border-green-200"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <FaPaperPlane />
                  <span>Success! We've received your request.</span>
                </motion.div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name Input */}
                <div className="relative">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-teal-500/70">
                    <FaUser />
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Full Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus('name')}
                    onBlur={() => handleBlur('name')}
                    className="w-full pl-12 pr-6 py-4 rounded-xl border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white"
                  />
                </div>
                
                {/* Email Input */}
                <div className="relative">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-teal-500/70">
                    <FaAt />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={() => handleBlur('email')}
                    className="w-full pl-12 pr-6 py-4 rounded-xl border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white"
                  />
                </div>
              </div>
              
              {/* Message Textarea */}
              <div className="relative">
                <div className="absolute left-5 top-5 text-teal-500/70">
                  <FaCommentAlt />
                </div>
                <textarea
                  name="message"
                  placeholder="Tell us about your trip idea or question..."
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={() => handleBlur('message')}
                  className="w-full pl-12 pr-6 pt-4 pb-4 rounded-xl border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all duration-300 resize-none bg-gray-50/50 hover:bg-white"
                />
              </div>
              
              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white font-semibold py-4 rounded-xl shadow-lg shadow-teal-500/40 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.005, y: -2 }}
                whileTap={{ scale: 0.99 }}
              >
                <span>Submit Inquiry</span>
                <FaPaperPlane />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}