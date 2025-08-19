import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import { motion } from "motion/react";

const OurWork = () => {
  const workData = [
    {
      title: "Mobile app marketing",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage....",
      image: assets.work_mobile_app,
    },
    {
      title: "Dashboard management",
      description: "We help you execute your plan and deliver results.",
      image: assets.work_dashboard_management,
    },
    {
      title: "Fitness app promotion",
      description:
        "We help you create a marketing strategy that drives results.",
      image: assets.work_fitness_app,
    },
  ];

  // Container animation (for stagger)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25, ease: "easeOut" },
    },
  };

  // Each card animation
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <motion.div
      id="our-works"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }} 
      variants={containerVariants}
    >
      {/* Title */}
      <Title
        title="Our latest work"
        decs="From strategy to execution, we craft digital solutions that move your business forward."
      />

      {/* Work cards */}
      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl"
        variants={containerVariants}
      >
        {workData.map((work, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ scale: 1.05, y: -3 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="cursor-pointer"
          >
            <img
              src={work.image}
              className="w-full rounded-xl shadow-md"
              alt={work.title}
            />
            <h3 className="mt-3 mb-2 text-lg font-semibold">{work.title}</h3>
            <p className="text-sm opacity-60 w-5/6">{work.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default OurWork;
