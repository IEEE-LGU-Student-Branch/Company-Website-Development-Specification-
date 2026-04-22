import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Cloud, Settings, Code, BarChart, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'AI Automation',
    desc: 'Custom LLMs and intelligent agents to automate your business workflows.',
    icon: <Cpu className="w-10 h-10 text-blue-500" />,
  },
  {
    title: 'Cloud Solutions',
    desc: 'Scalable AWS/Azure infrastructure with 99.9% uptime and security.',
    icon: <Cloud className="w-10 h-10 text-purple-500" />,
  },
  {
    title: 'DevOps Engineering',
    desc: 'Streamlined CI/CD pipelines and Docker/Kubernetes orchestration.',
    icon: <Settings className="w-10 h-10 text-indigo-500" />,
  },
  {
    title: 'Full-Stack Web',
    desc: 'High-performance React & Node.js applications built for scale.',
    icon: <Code className="w-10 h-10 text-blue-400" />,
  },
  {
    title: 'Machine Learning',
    desc: 'Data-driven predictive models and deep learning solutions.',
    icon: <BarChart className="w-10 h-10 text-purple-400" />,
  },
  {
    title: 'Cyber Security',
    desc: 'Enterprise-grade protection and vulnerability assessments.',
    icon: <ShieldCheck className="w-10 h-10 text-indigo-400" />,
  },
];

const ServicesGrid = () => {
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-3">Our Expertise</h2>
          <h3 className="text-4xl font-bold text-white">Solutions Built for the Future</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all cursor-default group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
              <p className="text-gray-400 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;