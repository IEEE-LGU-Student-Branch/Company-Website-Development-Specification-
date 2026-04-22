import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import project1 from '../assets/project1.jpg';
import project2 from '../assets/project2.jpg';
import project3 from '../assets/project3.jpg';
import project4 from '../assets/project4.jpg';
const projects = [
  {
    id: 1,
    title: 'AI Climate Guardian',
    category: 'AI',
    image: project1,
    desc: 'An intelligent agent monitoring real-time climate shifts using TensorFlow.'
  },
  {
    id: 2,
    title: 'SkyCast Weather',
    category: 'Cloud',
    image: project2,
    desc: 'Serverless weather forecasting application deployed on AWS.'
  },
  {
    id: 3,
    title: 'SecureRent Hub',
    category: 'Web',
    image: project3,
    desc: 'Full-stack car rental platform with secure payment integration.'
  },
  {
    id: 4,
    title: 'Neural Vision API',
    category: 'AI',
    image: project4,
    desc: 'Object detection API for real-time security surveillance.'
  }
];

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'AI', 'Cloud', 'Web'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-20 bg-slate-950 text-white min-h-screen pb-20">
      {/* Header */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            Our <span className="text-blue-500">Portfolio</span>
          </motion.h1>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === cat 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <div className="container mx-auto px-6">
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-slate-900 rounded-3xl overflow-hidden border border-white/5"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <span className="text-blue-400 text-sm font-mono mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-6">{project.desc}</p>
                  <div className="flex gap-4">
                    <button className="p-2 bg-white/5 rounded-full hover:bg-blue-600 transition-colors"><ExternalLink size={20} /></button>
                    <button className="p-2 bg-white/5 rounded-full hover:bg-blue-600 transition-colors"><Github size={20} /></button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio;