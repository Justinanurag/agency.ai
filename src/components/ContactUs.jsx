import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";
import { motion } from "motion/react";

const ContactUs = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "c6a14dc7-3e23-4a21-9bac-2793820aaf78");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Thank you for your submission");
        event.target.reset();
      } else {
        console.log("Error", data);
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, ease: "easeOut" },
    },
  };

  // Child animation (each input/field)
  const fieldVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      id="Contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.9 }} 
    >
      <Title
        title="Reach out to us"
        decs="From strategy to execution, we craft digital solutions that move your business forward."
      />

      {/* Form */}
      <motion.form
        onSubmit={onSubmit}
        className="grid sm:grid-cols-2 gap-6 max-w-2xl w-full bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-lg"
        variants={containerVariants}
      >
        {/* Name Field */}
        <motion.div variants={fieldVariants}>
          <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
            Your Name
          </label>
          <div className="flex items-center gap-2 pl-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus-within:border-primary transition-all">
            <img src={assets.person_icon} alt="" className="w-5 opacity-70" />
            <input
              type="text"
              placeholder="Enter your name"
              name="name"
              className="w-full p-3 text-sm bg-transparent outline-none placeholder-gray-400 dark:placeholder-gray-500"
              required
            />
          </div>
        </motion.div>

        {/* Email Field */}
        <motion.div variants={fieldVariants}>
          <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
            Email
          </label>
          <div className="flex items-center gap-2 pl-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus-within:border-primary transition-all">
            <img src={assets.email_icon} alt="" className="w-5 opacity-70" />
            <input
              type="email"
              placeholder="Enter email"
              name="email"
              className="w-full p-3 text-sm bg-transparent outline-none placeholder-gray-400 dark:placeholder-gray-500"
              required
            />
          </div>
        </motion.div>

        {/* Message */}
        <motion.div variants={fieldVariants} className="sm:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
            Message
          </label>
          <textarea
            rows={6}
            placeholder="Enter your message"
            name="message"
            className="w-full p-3 text-sm rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 outline-none placeholder-gray-400 dark:placeholder-gray-500 focus:border-primary transition-all resize-none"
          />
        </motion.div>

        {/* Submit Button */}
        <motion.div
          variants={fieldVariants}
          className="sm:col-span-2 flex justify-center"
        >
          <button
            type="submit"
            className="flex items-center gap-2 bg-primary text-white text-sm font-medium px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            Submit
            <img src={assets.arrow_icon} alt="" className="w-4" />
          </button>
        </motion.div>
      </motion.form>
    </motion.div>
  );
};

export default ContactUs;
