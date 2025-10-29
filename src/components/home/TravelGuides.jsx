"use client";
import { motion } from "framer-motion";
import {
  CheckCircle,
  ArrowRight,
  Sparkles,
  CloudSun,
  Calendar,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";

function TravelGuides() {
 const features = [
  {
    icon: CloudSun,
    title: "ODISHA: LOCAL INSIGHTS",
    description:
      "Odisha, the land of temples and pristine coastlines, offers a deep dive into ancient traditions and scenic beauty. We provide **local insights** on seasonal weather, best local transport, and hidden gems within the region.",
    color: "from-teal-500 to-cyan-500",
    bgColor: "from-teal-50 to-cyan-50",
    delay: 0.1,
  },
  {
    icon: Calendar,
    title: "INDIA: DOMESTIC TRAVEL",
    description:
      "Planning travel within India? We manage seamless connections for your Odisha trip, linking it with major hubs like Delhi, Mumbai, and Kolkata. Get **updated festival calendars** and inter-state travel guides.",
    color: "from-emerald-500 to-teal-500",
    bgColor: "from-emerald-50 to-teal-50",
    delay: 0.2,
  },
  {
    icon: MapPin,
    title: "INTERNATIONAL ACCESS",
    description:
      "For global travelers, we simplify your journey to Odisha. We provide **visa guidance**, international flight connectivity from Bhubaneswar (BBI), and tips for currency exchange and satellite navigation for smooth arrival.",
    color: "from-teal-600 to-emerald-600",
    bgColor: "from-teal-50 to-emerald-50",
    delay: 0.3,
  },
];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  return (
    <div className="relative bg-gradient-to-br from-teal-50 to-white py-16 px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 px-4 py-2 rounded-full text-sm font-medium text-teal-800 mb-6 border border-teal-200">
            <Sparkles className="w-4 h-4" />
            Travel Insights
          </div>

          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6 leading-tight">
            <span className="text-gray-900">Explore World</span>
            <span className="block bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent mt-2">
              Travel Tips For Every Journey
            </span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-emerald-500 mx-auto mb-6 rounded-full"></div>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Essential travel advice on weather, festivals, and transportation to make your Odisha journey unforgettable.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                {/* Card */}
                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 h-full flex flex-col">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed flex-grow">
                    {feature.description}
                  </p>

                  {/* Decorative Element */}
                  <div className={`mt-6 h-1 w-12 bg-gradient-to-r ${feature.color} rounded-full`}></div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="bg-gradient-to-r from-teal-600 to-emerald-500 rounded-2xl p-10 md:p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjEiIGQ9Ik0zNiAzNGMwLTIuMjA5LTEuNzktNC00LTRzLTQgMS43OTEtNCA0YzAgMi4yMDkgMS43OSA0IDQgNHM0LTEuNzkxIDQtNEM0MCAzNS43OTEgMzguMjA5IDM0IDM2IDM0em0wLTZjMS4xMDUgMCAyIC44OTUgMiAycy0uODk1IDItMiAyLTItLjg5NS0yLTJzLjg5NS0yIDItMnoiLz48L2c+PC9zdmc+')] opacity-20"></div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Explore Odisha?
              </h3>
              <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of travelers who've discovered the beauty of Eastern India with our expertly crafted journeys.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white text-teal-700 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default TravelGuides;