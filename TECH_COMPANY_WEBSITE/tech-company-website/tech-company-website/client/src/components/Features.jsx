import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import team from '../assets/team.jpg';

const Features = () => {
  const points = [
    "Cutting-edge AI & Machine Learning Integration",
    "Cloud-Native Architecture for Global Scaling",
    "Agile Development with Rapid Deployment",
    "Enterprise-Grade Security Protocols",
    "Dedicated 24/7 Technical Support"
  ];

  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Image/Visual Placeholder */}
         <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  className="flex-1 relative"
>
  <div className="w-full h-[500px] rounded-3xl border border-white/10 overflow-hidden relative">
  <img
    src={team}
    alt="DevX Core Value"
    className="w-full h-full object-cover object-center scale-105"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
</div>
</motion.div>

          {/* Right: Text Content */}
          <div className="flex-1">
            <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4">Why DevX</h2>
            <h3 className="text-4xl font-bold text-white mb-6">Expertise You Can Trust</h3>
            <p className="text-gray-400 mb-8 text-lg">
              We don't just write code; we solve business problems. Our team combines deep technical knowledge with a strategic approach to ensure your digital products succeed in a competitive market.
            </p>
            
            <ul className="space-y-4">
              {points.map((point, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 text-gray-200"
                >
                  <CheckCircle2 className="text-blue-500 w-6 h-6" />
                  <span className="text-lg">{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;