import React from "react";
import { company_logos } from "../assets/assets";
import { motion } from "motion/react";

const TrustedBy = () => {
  return (
    <div className="flex flex-col items-center px-4 sm:px-8 lg:px-24 xl:px-40 gap-10 text-gray-700 dark:text-white/80 py-16">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-xl sm:text-2xl font-semibold"
      >
        Trusted by Leading Companies
      </motion.h1>

      {/* Logos */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: true }}
        className="flex items-center justify-center flex-wrap gap-10 m-4"
      >
        {company_logos.map((logo, index) => (
          <motion.img
            key={index}
            src={logo}
            alt={`Company logo ${index + 1}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
            viewport={{ once: true }}
            className="max-h-6 sm:max-h-8  transition duration-300"
          />
        ))}
      </motion.div>
    </div>
  );
};

export default TrustedBy;
