import React from "react";
import assets from "../assets/assets";
import { motion } from "motion/react";

const Footer = ({ theme }) => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, ease: "easeOut" },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.7 }} // 👈 triggers when 30% visible
    >
      {/* Top Section */}
      <motion.div
        className="flex justify-between lg:items-center max-lg:flex-col gap-10 border-b border-gray-200 dark:border-gray-700 pb-10"
        variants={containerVariants}
      >
        {/* Left Section */}
        <motion.div
          className="space-y-5 text-sm text-gray-700 dark:text-gray-400"
          variants={itemVariants}
        >
          <img
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            className="w-32 sm:w-44"
            alt="Logo"
          />
          <p className="max-w-md">
            From strategy to execution, we craft digital solutions that move
            your business forward.
          </p>

          <ul className="flex gap-6 text-sm font-medium">
            <li>
              <a className="hover:text-primary transition-colors" href="#hero">
                Home
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#services"
              >
                Services
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#our-works"
              >
                Our Work
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#Contact-us"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Right Section */}
        <motion.div
          className="text-gray-600 dark:text-gray-400 w-full max-w-md"
          variants={itemVariants}
        >
          <h3 className="font-semibold text-lg">Subscribe to our newsletter</h3>
          <p className="text-sm mt-2 mb-6">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <div className="flex items-center gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition cursor-pointer">
              Subscribe
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Section */}
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-sm text-gray-600 dark:text-gray-400"
        variants={itemVariants}
      >
        <p className="text-center sm:text-left">
          © 2025 <span className="font-semibold">agency.io</span>{" "}
          (justinanurag0.2) — All Rights Reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="hover:opacity-80 transition">
            <img src={assets.facebook_icon} alt="Facebook" className="w-5 h-5" />
          </a>
          <a
            href="https://www.instagram.com/justinanurag0.2/"
            className="hover:opacity-80 transition"
          >
            <img
              src={assets.instagram_icon}
              alt="Instagram"
              className="w-5 h-5"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/anuragtiwari02"
            className="hover:opacity-80 transition"
          >
            <img
              src={assets.linkedin_icon}
              alt="LinkedIn"
              className="w-5 h-5"
            />
          </a>
          <a
            href="https://x.com/justinanurag0_2"
            className="hover:opacity-80 transition"
          >
            <img src={assets.twitter_icon} alt="Twitter" className="w-5 h-5" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Footer;
