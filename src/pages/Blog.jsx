import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaUser,
  FaQuoteLeft,
  FaArrowRight,
  FaBook,
} from "react-icons/fa";
// Import images from assets
import odishaTripImg from "../assets/OdishaRoad.jpg";
import konarkTempleImg from "../assets/konark.jpg";
import bhubaneswarImg from "../assets/lingaraj.jpg";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";

function Blog() {
  const blogPosts = [
    {
      id: 1,
      title:
        "Odisha Road Adventures: Discover the Untouched Beauty Beyond the Usual",
      description:
        "Unveil Odisha’s best-kept secrets — from hidden waterfalls to coastal getaways — all from the comfort of your self-drive rental car.",
      imageUrl: odishaTripImg,
      date: "July 15, 2024",
      author: "Wanderlust Writer",
      content: `Odisha is a land of contrasts — ancient temples rise beside golden beaches, and dense forests hide breathtaking waterfalls. If you’ve been craving an offbeat road trip, this is your sign to explore Odisha like never before.
  
Hit the highway from Bhubaneswar and weave through scenic routes that reveal the state’s hidden gems. Discover the peace of Taptapani’s hot springs, the surreal blue of Satkosia Gorge, and the serenity of Atri’s natural spas. Every destination tells a story, blending nature, spirituality, and culture.
  
With a rental car, you have the freedom to stop wherever curiosity leads you — maybe a roadside stall serving hot chai, or a small village celebrating a local festival. Odisha’s charm lies in these spontaneous moments. So, fill up the tank, cue your favorite playlist, and let the road guide you through the heart of this incredible state.`,
    },
    {
      id: 2,
      title: "Drive to the Sun: A Perfect Day Trip to Konark Temple",
      description:
        "Experience the legendary Konark Sun Temple your way — flexible, comfortable, and unforgettable with your own rental car.",
      imageUrl: konarkTempleImg,
      date: "July 10, 2024",
      author: "Culture Nomad",
      content: `A journey to the Konark Sun Temple isn’t just a visit — it’s an experience steeped in art, history, and spirituality. Nestled on Odisha’s eastern coast, this UNESCO World Heritage marvel is best explored at your own rhythm, and renting a car is the perfect way to make that happen.
  
Skip the crowded tour buses and chart your own route along the picturesque Puri–Konark Marine Drive. You can catch a golden sunrise at Chandrabhaga Beach, make an impromptu detour to Ramachandi Temple, or stop for piping-hot pakoras at a local stall.
  
The flexibility of a rental car lets you truly savor the journey. Capture stunning coastal views, linger longer at your favorite spots, and travel in comfort. For families, couples, or solo explorers, self-drive rentals offer the independence to make the most of this iconic coastal trip.`,
    },
    {
      id: 3,
      title: "Smooth Rides in Bhubaneswar: Smart Driving Tips for Visitors",
      description:
        "Master the streets of Bhubaneswar with these essential driving tips — perfect for anyone renting a car in the Temple City.",
      imageUrl: bhubaneswarImg,
      date: "July 05, 2024",
      author: "Urban Explorer",
      content: `Exploring Bhubaneswar by car is one of the best ways to experience its balance of tradition and modernity. From ancient temples to vibrant street food lanes, the city has something for everyone — and having your own wheels makes it even better.
  
Before hitting the road, familiarize yourself with key areas like Jaydev Vihar, Patia, and Old Town. Rush hours can get busy, especially around major junctions, so plan your travel times accordingly. Parking is usually easy to find near malls and tourist attractions, but always use marked parking lots to avoid fines.
  
If you’re new to Indian city driving, go for a car with GPS navigation and rear-view assistance. Stay alert for two-wheelers and auto-rickshaws, especially in narrow lanes. With a little preparation, you can explore Bhubaneswar’s rich history, markets, and eateries stress-free. Whether you’re visiting Lingaraj Temple or heading to Nandankanan Zoo, a rental car ensures your journey is smooth, flexible, and fun.`,
    },
  ];

  const BlogPostCard = ({ post }) => {
    return (
      <motion.div
        className="bg-white rounded-2xl shadow-sm overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:shadow-md border border-gray-100 group"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* <div className="absolute top-4 left-4 z-20">
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md flex items-center gap-1">
              <FaCalendarAlt className="text-xs" />
              {post.date}
            </span>
          </div> */}
        </div>

        <div className="p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <FaUser className="text-teal-600" />
            <span className="text-sm text-gray-600">{post.author}</span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-700 transition-colors">
            {post.title}
          </h3>

          <div className="relative mb-4">
            <FaQuoteLeft className="absolute -top-2 -left-2 text-teal-100 text-2xl" />
            <p className="text-gray-600 text-sm pl-4 line-clamp-3">
              {post.description}
            </p>
          </div>

          <div className="mt-auto pt-4">
            <Link
              to={`/blog/${post.id}`}
              state={{ post }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-500 text-white px-4 py-2.5 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-md"
            >
              <span>Read More</span>
              <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      {/* Blog Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-teal-50 to-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-100 to-emerald-100 text-teal-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-teal-200">
            <FaBook className="text-teal-600" />
            TRAVEL INSIGHTS
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Our{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Travel Blog
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Explore expert travel tips, destination highlights, and inspiring
            stories from our journeys across Odisha, India, and beyond. Let your
            next adventure begin here.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="h-1.5 w-24 bg-gradient-to-r from-teal-600 to-emerald-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        {/* <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest Travel Stories
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get inspired by our collection of travel experiences, tips, and
            guides for exploring Eastern India.
          </p>
        </div> */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>

        {/* <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 border-2 border-teal-500 text-teal-700 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:bg-teal-50 hover:border-teal-600">
            <span>View All Articles</span>
            <FaArrowRight className="text-sm" />
          </button>
        </div> */}
      </section>
      <WhatsAppFloatingButton />
    </>
  );
}

export default Blog;
