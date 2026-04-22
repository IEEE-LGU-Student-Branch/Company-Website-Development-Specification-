import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Shield } from 'lucide-react';
import office from '../assets/office.jpg'

const About = () => {
  const values = [
    { icon: <Target className="text-blue-500" />, title: "Our Mission", desc: "To accelerate global innovation by providing enterprise-grade AI and Cloud solutions." },
    { icon: <Lightbulb className="text-purple-500" />, title: "Our Vision", desc: "Setting the standard for the next generation of digital engineering and automation." },
    { icon: <Users className="text-indigo-500" />, title: "Our Team", desc: "A diverse group of engineers and thinkers dedicated to solving complex problems." },
    { icon: <Shield className="text-blue-400" />, title: "Our Values", desc: "Integrity, transparency, and a relentless pursuit of technical excellence." },
  ];

  return (
    <div className="pt-20 bg-slate-950 text-white">
      {/* Header Section */}
      <section className="py-20 bg-linear-to-b from-blue-900/20 to-transparent">
        <div className="container mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Driving the Future of <br />
            <span className="text-blue-500">Technology</span>
          </motion.h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            At DevX, we bridge the gap between complex technology and business success. 
            Based in Lahore, we serve clients globally with cutting-edge software solutions.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden border border-white/10"
          >
            <img 
              src={office}
              alt="Our Office" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Started by a group of passionate software engineers, DevX began with a single goal: 
              to make high-end technology accessible to growing businesses. 
            </p>
            <p className="text-gray-400 leading-relaxed">
              Today, we specialize in **AI integration, Cloud migration, and Full-stack development**. 
              We believe in building long-term partnerships, not just projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all"
              >
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;