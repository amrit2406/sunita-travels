import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaUser, FaArrowLeft, FaQuoteLeft, FaShareAlt, FaBook } from "react-icons/fa";

const BlogPost = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { post } = location.state || {};

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-white">
        <motion.div 
          className="text-center p-10 bg-white rounded-2xl shadow-sm max-w-md border border-gray-100"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaQuoteLeft className="text-teal-600 text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Post Not Found</h2>
          <p className="text-gray-600 mb-6">The blog post you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-500 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
          >
            <FaArrowLeft className="text-sm" />
            <span>Back to Blog</span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      {/* Blog Post Hero with Integrated Image */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-teal-50 to-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.button
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 text-teal-700 hover:text-teal-900 mb-8 transition-colors duration-300"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <FaArrowLeft />
            <span>Back to Blog</span>
          </motion.button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
                <FaBook className="text-teal-600" />
                TRAVEL STORY
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                    <FaUser className="text-teal-600" />
                  </div>
                  <span className="font-medium">{post.author}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                    <FaCalendarAlt className="text-teal-600" />
                  </div>
                  <span className="font-medium">{post.date}</span>
                </div>
              </div>
              
              <motion.button 
                className="flex items-center gap-2 text-teal-700 hover:text-teal-900 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaShareAlt />
                <span>Share this article</span>
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-teal-200 rounded-lg transform rotate-12 z-0"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-emerald-200 rounded-lg transform -rotate-12 z-0"></div>
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-80 object-cover rounded-2xl shadow-lg border-4 border-white relative z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <motion.div 
          className="bg-white rounded-2xl shadow-sm p-8 md:p-12 border border-gray-100"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
              {post.content}
            </p>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Share this article</h3>
            <div className="flex gap-4">
              <motion.button 
                className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 hover:bg-teal-600 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaShareAlt />
              </motion.button>
              <motion.button 
                className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 hover:bg-teal-600 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <span className="font-bold">f</span>
              </motion.button>
              <motion.button 
                className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 hover:bg-teal-600 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <span className="font-bold">t</span>
              </motion.button>
              <motion.button 
                className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 hover:bg-teal-600 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <span className="font-bold">in</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <button
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 border-2 border-teal-500 text-teal-700 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:bg-teal-50"
          >
            <FaArrowLeft className="text-sm" />
            <span>Back to Blog</span>
          </button>
        </motion.div>
      </section>
    </>
  );
};

export default BlogPost;