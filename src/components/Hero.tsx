import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          className="text-center max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-5xl lg:text-7xl font-bold mb-4"
            variants={itemVariants}
          >
            <motion.span 
              className="accent-text"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Daniel
            </motion.span>{' '}
            <motion.span 
              className="text-white"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Alausa
            </motion.span>
          </motion.h1>
          <motion.h2 
            className="text-2xl lg:text-3xl text-gray-300 mb-6 font-medium"
            variants={itemVariants}
          >
            Product/Project Manager
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-400 mb-8 leading-relaxed max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Detail-oriented and user-focused individual passionate about organizing systems 
            and improving workflows. Eager to support teams and projects using collaborative 
            and human-centered approaches.
          </motion.p>
          <motion.button 
            className="btn-solid text-white px-8 py-4 rounded-full font-semibold 
                       flex items-center gap-3 hover-lift mx-auto"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Download size={20} />
            </motion.div>
            View Resume
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;