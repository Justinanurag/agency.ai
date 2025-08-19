import React from "react";
import { motion } from "motion/react";

const Title = ({ title, decs }) => {
  return (
    <>
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="text-3xl sm:text-5xl font-medium text-center"
      >
        {title}
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-lg text-center text-gray-500 dark:text-white/75 mb-6 mt-3"
      >
        {decs}
      </motion.p>
    </>
  );
};

export default Title;
