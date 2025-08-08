import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Project Manager',
      company: 'EmpowerQ',
      period: 'Current',
      location: 'Remote',
      description: 'Leading community empowerment initiatives and stakeholder engagement.',
      tasks: [
        'Engaged with key stakeholders and partners to align on project goals and deliverables',
        'Supported the successful planning and execution of community empowerment events',
        'Managed and moderated the NGO\'s online and offline communities to drive engagement and participation',
        'Oversaw timelines, task coordination, and reporting to ensure smooth program delivery',
        'Facilitated communication across team members and departments to keep projects moving'
      ]
    },
    {
      role: 'Intern',
      company: 'NAFDAC',
      period: 'June 2024 – October 2024',
      location: 'Nigeria',
      description: 'Maintained lab documentation, assisted in basic lab processes.',
      tasks: [
        'Maintained accurate lab documentation',
        'Assisted in basic laboratory processes',
        'Ensured compliance with safety protocols'
      ]
    },
    {
      role: 'Content & Visual Coordinator',
      company: 'Niche Perfume Brand',
      period: 'May 2024 – April 2025',
      location: 'Remote',
      description: 'Supported product launch, organized shoots, managed content.',
      tasks: [
        'Coordinated product launch campaigns',
        'Organized and managed photo shoots',
        'Managed content across multiple platforms'
      ]
    },
    {
      role: 'Event Planning Assistant',
      company: 'Freelance',
      period: '2022 – 2025',
      location: 'Various',
      description: 'Supported event planning and vendor coordination.',
      tasks: [
        'Assisted in comprehensive event planning',
        'Coordinated with multiple vendors',
        'Managed event timelines and logistics'
      ]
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
    hidden: { opacity: 0, x: -50, rotateY: -15 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };
  return (
    <section id="experience" className="py-20">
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
            Experience
          </motion.h2>
          <motion.p 
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Professional journey in project coordination and workflow management
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="solid-card rounded-3xl p-8 hover-lift solid-glow-hover cursor-pointer"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                <motion.h3 
                  className="text-xl font-bold text-white mb-2"
                  whileHover={{ color: "#10B981" }}
                >
                  {exp.role}
                </motion.h3>
                <motion.h4 
                  className="text-lg accent-text font-semibold mb-3"
                  whileHover={{ scale: 1.05 }}
                >
                  {exp.company}
                </motion.h4>
                
                <motion.div 
                  className="flex items-center gap-4 text-gray-400 text-sm mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.6 }}
                >
                  <div className="flex items-center gap-1">
                    <motion.div whileHover={{ rotate: 360 }}>
                      <Calendar size={16} />
                    </motion.div>
                    <span>{exp.period}</span>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center gap-1 text-gray-400 text-sm mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.7 }}
                >
                  <motion.div whileHover={{ rotate: 360 }}>
                    <MapPin size={16} />
                  </motion.div>
                  <span>{exp.location}</span>
                </motion.div>
              </motion.div>

              <motion.p 
                className="text-gray-300 mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.8 }}
              >
                {exp.description}
              </motion.p>

              <motion.ul 
                className="space-y-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.9 }}
              >
                {exp.tasks.map((task, taskIndex) => (
                  <motion.li 
                    key={taskIndex} 
                    className="text-gray-400 text-sm flex items-start gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + taskIndex * 0.1 + 1 }}
                  >
                    <motion.span 
                      className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"
                      whileHover={{ scale: 1.5 }}
                    ></motion.span>
                    {task}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;