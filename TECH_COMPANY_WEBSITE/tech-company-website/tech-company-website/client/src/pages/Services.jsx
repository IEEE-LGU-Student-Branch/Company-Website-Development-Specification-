import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Cloud, Settings, Code, ShieldCheck, Zap } from 'lucide-react';

const serviceDetails = [
  {
    title: "AI & Machine Learning",
    desc: "We build custom LLMs, predictive analytics, and computer vision solutions that turn data into actionable insights.",
    features: ["Custom GPT Integration", "Predictive Modeling", "Natural Language Processing"],
    icon: <Cpu size={40} className="text-blue-500" />,
    color: "from-blue-600/20"
  },
  {
    title: "Cloud Infrastructure",
    desc: "Architecting resilient, scalable environments on AWS and Azure with a focus on cost-optimization and performance.",
    features: ["Serverless Architecture", "Cloud Migration", "Multi-cloud Strategy"],
    icon: <Cloud size={40} className="text-purple-500" />,
    color: "from-purple-600/20"
  },
  {
    title: "DevOps & CI/CD",
    desc: "Automating your development lifecycle with robust pipelines, containerization, and infrastructure as code.",
    features: ["Kubernetes Orchestration", "GitHub Actions / GitLab CI", "Terraform & Ansible"],
    icon: <Settings size={40} className="text-indigo-500" />,
    color: "from-indigo-600/20"
  }
];

const Services = () => {
  return (
    <div className="pt-20 bg-slate-950 text-white min-h-screen">
      {/* Header */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            Our <span className="text-blue-500">Expertise</span>
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Comprehensive technology solutions tailored to your business goals. 
            We combine engineering excellence with strategic thinking.
          </p>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="pb-20">
        <div className="container mx-auto px-6 space-y-24">
          {serviceDetails.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
            >
              {/* Visual Side */}
              <div className={`flex-1 w-full h-80 bg-linear-to-br ${service.color} to-transparent rounded-3xl border border-white/10 flex items-center justify-center`}>
                <div className="p-10 bg-slate-900 rounded-2xl shadow-2xl border border-white/5 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
              </div>

              {/* Text Side */}
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                  {service.desc}
                </p>
                <ul className="grid grid-cols-1 gap-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <Zap size={18} className="text-blue-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;