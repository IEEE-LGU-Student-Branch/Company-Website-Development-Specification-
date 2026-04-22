import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Projects Completed', value: '100', suffix: '+' },
  { label: 'Expert Engineers', value: '25', suffix: '+' },
  { label: 'Client Satisfaction', value: '99', suffix: '%' },
  { label: 'Years of Innovation', value: '5', suffix: '+' },
];

const AboutSummary = () => {
  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4">
              Who We Are
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              We Are the Vanguard of <br /> 
              <span className="text-gray-400">Digital Transformation</span>
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Founded on the principles of innovation and agility, TechVanguard helps 
              businesses navigate the complex world of modern technology. We don't just 
              build software; we build the future of your business through 
              Scalable Cloud, Intelligent AI, and Robust DevOps.
            </p>
          </motion.div>

          {/* Right Side: Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center hover:border-blue-500/50 transition-colors group"
              >
                <h4 className="text-4xl md:text-5xl font-extrabold text-blue-500 mb-2 group-hover:text-purple-500 transition-colors">
                  {stat.value}{stat.suffix}
                </h4>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSummary;