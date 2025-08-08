import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-4xl lg:text-5xl font-bold accent-text mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Education
          </motion.h2>
          <motion.p 
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Academic foundation in analytical thinking and scientific methodology
          </motion.p>
        </motion.div>

        <div className="flex justify-center">
          <motion.div 
            className="solid-border rounded-3xl p-8 max-w-2xl w-full hover-lift solid-glow-hover"
            initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
            whileHover={{ 
              scale: 1.02,
              rotateY: 2,
              transition: { duration: 0.3 }
            }}
          >
            <motion.div 
              className="flex items-start gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div 
                className="w-16 h-16 rounded-full solid-card flex items-center justify-center 
                          solid-glow flex-shrink-0 border-2 border-emerald-400"
                whileHover={{ 
                  scale: 1.2,
                  rotate: 360,
                  transition: { duration: 0.5 }
                }}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    transition: { duration: 2, repeat: Infinity }
                  }}
                >
                  <GraduationCap size={32} className="text-emerald-400" />
                </motion.div>
              </motion.div>
              
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <motion.h3 
                  className="text-2xl font-bold text-white mb-2"
                  whileHover={{ color: "#10B981", scale: 1.02 }}
                >
                  Bachelor of Science in Chemistry
                </motion.h3>
                <motion.h4 
                  className="text-lg accent-text font-semibold mb-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  Olabisi Onabanjo University, Ogun State
                </motion.h4>
                
                <motion.div 
                  className="flex items-center gap-2 text-gray-400 mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <motion.div whileHover={{ rotate: 360 }}>
                    <Calendar size={16} />
                  </motion.div>
                  <span>2021 – 2025</span>
                </motion.div>
                
                <motion.p 
                  className="text-gray-300 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  Developed strong analytical and problem-solving skills through rigorous 
                  scientific study. Gained experience in data analysis, research methodology, 
                  and systematic approaches to complex challenges.
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;