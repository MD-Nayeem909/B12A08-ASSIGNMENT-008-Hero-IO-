import React from "react";
import { motion } from "motion/react"
import Cat from '../../assets/App-Error-Cat.png'

const AppNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-4">
      {/* Animated Illustration */}
      <motion.div
        className="w-72 h-72 mb-6"
        initial={{ y: -10 }}
        animate={{ y: [0, -10, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: "easeInOut",
        }}
      >
        <img
          src={Cat}
          alt="App Not Found"
          className="w-full h-full object-contain"
        />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        OPPS!! APP NOT FOUND
      </motion.h1>

      {/* Description */}
      <motion.p
        className="text-gray-600 max-w-md mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        The App you are requesting is not found on our system. Please try another app.
      </motion.p>

      {/* Animated Button */}
      <motion.button
        whileHover={{
          scale: 1.05,
          boxShadow: "0px 0px 15px rgba(147, 51, 234, 0.6)",
        }}
        whileTap={{ scale: 0.95 }}
        onClick={() => window.history.back()}
        className="px-6 py-3 bg-purple-600 text-white font-medium rounded-lg shadow-md hover:bg-purple-700 transition"
      >
        Go Back!
      </motion.button>
    </div>
  );
};

export default AppNotFound;
