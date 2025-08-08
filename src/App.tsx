import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 grid-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Gradient overlay */}
      
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      
      {/* Footer */}
      <motion.footer 
        className="relative z-10 py-8 text-center text-gray-400"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.p
            whileHover={{ color: "#10B981", scale: 1.05 }}
          >
            &copy; 2025 Daniel Alausa. All rights reserved.
          </motion.p>
        </div>
      </motion.footer>
    </motion.div>
  );
}

export default App;