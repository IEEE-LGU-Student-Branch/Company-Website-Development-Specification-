import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import project1 from '../assets/project1.jpg';
import project2 from '../assets/project2.jpg';
import project3 from '../assets/project3.jpg';
import project4 from '../assets/project4.jpg';

const projects = [
  {
    title: 'AI Climate Guardian',
    category: 'Artificial Intelligence',
    image: project1,
    tags: ['Python', 'TensorFlow', 'React']
  },
  {
    title: 'SkyCast Weather App',
    category: 'Cloud Solutions',
    image: project2,
    tags: ['Next.js', 'Vercel', 'Tailwind']
  },
  {
    title: 'SecureRent Platform',
    category: 'Web Development',
    image: project3,
    tags: ['Node.js', 'MongoDB', 'React']
  }
];

const FeaturedPortfolio = () => {
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">Our Work</h2>
            <h3 className="text-4xl font-bold text-white mb-4">Featured Projects</h3>
            <p className="text-gray-400">A glimpse into the digital solutions we've engineered for clients worldwide.</p>
          </div>
          <Link 
            to="/portfolio" 
            className="group flex items-center gap-2 text-white font-semibold border-b border-blue-500 pb-1 hover:text-blue-400 transition-colors"
          >
            View Full Portfolio <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-white/5"
            >
              {/* Image Container */}
              <div className="h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-blue-400 text-sm font-medium">{project.category}</span>
                <h4 className="text-xl font-bold text-white mt-1 mb-4">{project.title}</h4>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-mono text-gray-400 bg-white/5 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPortfolio;