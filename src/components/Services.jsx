import React from "react";
import assets from "../assets/assets";
import Title from "./Title";
import ServicesCard from "./Servicescard";
import { motion } from "motion/react";

const Services = () => {
  const servicesData = [
    {
      title: "Advertising",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: assets.ads_icon,
    },
    {
      title: "Content marketing",
      description: "We help you execute your plan and deliver results.",
      icon: assets.marketing_icon,
    },
    {
      title: "Content writing",
      description: "We help you create a marketing strategy that drives.",
      icon: assets.content_icon,
    },
    {
      title: "Social media",
      description:
        "We help you build a strong social media presence and engage with your audience.",
      icon: assets.social_icon,
    },
  ];

  // Parent variant (container)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        ease: "easeOut",
      },
    },
  };

  // Child variant (cards)
  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <motion.div
      id="services"
      className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }} 
    >
      {/* Background image */}
      <img
        src={assets.bgImage2}
        alt=""
        className="absolute -top-110 -left-70 -z-1 dark:hidden"
      />

      {/* Title */}
      <Title
        title="How can I help?"
        decs="From strategy to execution, we craft digital solutions that move your business forward."
      />

      {/* Cards */}
      <motion.div
        className="flex flex-col md:grid grid-cols-2"
        variants={containerVariants}
      >
        {servicesData.map((service, index) => (
          <motion.div key={index} variants={cardVariants}>
            <ServicesCard service={service} index={index} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Services;
