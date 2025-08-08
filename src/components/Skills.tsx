import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Users, 
  Brain, 
  Calendar,
  CheckSquare,
  Target,
  MessageSquare,
  Globe
} from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'Agile & Waterfall', icon: Zap },
    { name: 'Trello', icon: CheckSquare },
    { name: 'Asana', icon: Target },
    { name: 'Google Workspace', icon: Globe },
    { name: 'Team Collaboration', icon: Users },
    { name: 'User-Centered Thinking', icon: Brain },
    { name: 'Problem Solving', icon: MessageSquare },
    { name: 'Timeline Management', icon: Calendar },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };
  return (
    <section id="skills" className="py-20">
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
            Skills & Expertise
          </motion.h2>
          <motion.p 
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            A comprehensive toolkit for project coordination and workflow optimization
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                className="solid-card rounded-2xl p-6 text-center cursor-pointer group hover-lift solid-glow-hover"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotate: [0, -1, 1, 0],
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full solid-card flex items-center 
                            justify-center solid-glow border-2 border-emerald-400"
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 360,
                    transition: { duration: 0.5 }
                  }}
                >
                  <Icon size={28} className="text-emerald-400" />
                </motion.div>
                <motion.h3 
                  className="text-white font-semibold text-sm"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  {skill.name}
                </motion.h3>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;