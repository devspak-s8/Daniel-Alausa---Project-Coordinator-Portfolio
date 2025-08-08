import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Agile Methodology',
      provider: 'Coursera',
      description: 'Comprehensive understanding of Agile principles and practices for project management.',
      skills: ['Scrum Framework', 'Sprint Planning', 'Team Collaboration']
    },
    {
      title: 'Google Project Management',
      provider: 'Coursera',
      description: 'Professional certificate covering end-to-end project management methodologies.',
      skills: ['Project Planning', 'Risk Management', 'Stakeholder Communication']
    },
    {
      title: 'Managing Projects with Microsoft',
      provider: 'LinkedIn Learning',
      description: 'Advanced techniques for project management using Microsoft tools and platforms.',
      skills: ['Microsoft Project', 'Resource Management', 'Timeline Optimization']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };
  return (
    <section id="certifications" className="py-20">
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
            Certifications
          </motion.h2>
          <motion.p 
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Continuous learning and professional development in project management
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="solid-card rounded-3xl p-8 hover-lift solid-glow-hover group cursor-pointer"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="w-16 h-16 rounded-full solid-card flex items-center justify-center 
                          solid-glow mb-6 border-2 border-orange-400"
                whileHover={{ 
                  scale: 1.2,
                  rotate: 360,
                  transition: { duration: 0.5 }
                }}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    transition: { duration: 3, repeat: Infinity }
                  }}
                >
                  <Award size={32} className="text-orange-400" />
                </motion.div>
              </motion.div>
              
              <motion.h3 
                className="text-xl font-bold text-white mb-2"
                whileHover={{ color: "#F59E0B", scale: 1.02 }}
              >
                {cert.title}
              </motion.h3>
              <motion.h4 
                className="text-lg accent-text font-semibold mb-4 flex items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                {cert.provider}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <ExternalLink size={16} />
                </motion.div>
              </motion.h4>
              
              <motion.p 
                className="text-gray-300 mb-6 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.6 }}
              >
                {cert.description}
              </motion.p>
              
              <motion.div 
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.7 }}
              >
                <motion.h5 
                  className="text-sm font-semibold text-gray-400 uppercase tracking-wide"
                  whileHover={{ color: "#10B981" }}
                >
                  Key Skills
                </motion.h5>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      className="px-3 py-1 text-xs bg-emerald-500/20 text-emerald-300 
                               rounded-full border border-emerald-500/30"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.1 + 0.8 }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: "rgba(16, 185, 129, 0.3)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;