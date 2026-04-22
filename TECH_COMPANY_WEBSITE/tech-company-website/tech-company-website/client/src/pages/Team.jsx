import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Twitter, Mail } from 'lucide-react';
import profile from '../assets/profile.jpg'

const teamMembers = [
  {
    name: "Ali Ahmed",
    role: "Lead Software Engineer",
    image: profile,
    bio: "Expert in Full-Stack Development and Cloud Architecture with a focus on scalable systems.",
    social: { linkedin: "#", github: "#", twitter: "#" }
  },
  {
    name: "Laiba",
    role: "AI/ML Specialist",
    image: profile,
    bio: "Specializing in Natural Language Processing and Custom LLM integration for enterprise clients.",
    social: { linkedin: "#", github: "#", twitter: "#" }
  },
  {
    name: "XYZ",
    role: "DevOps & Security",
    image: profile,
    bio: "Ensuring 99.9% uptime and enterprise-grade security for all our cloud infrastructures.",
    social: { linkedin: "#", github: "#", twitter: "#" }
  }
];

const Team = () => {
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
            Meet the <span className="text-blue-500">Experts</span>
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Our team consists of industry veterans and creative thinkers dedicated 
            to pushing the boundaries of what's possible in tech.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900 border border-white/5 rounded-3xl p-8 hover:border-blue-500/40 transition-all group"
              >
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-500/20 group-hover:border-blue-500 transition-all">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-400 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>
                  
                  <div className="flex justify-center gap-4 text-gray-500">
                    <a href={member.social.linkedin} className="hover:text-white transition-colors"><Linkedin size={20} /></a>
                    <a href={member.social.github} className="hover:text-white transition-colors"><Github size={20} /></a>
                    <a href={member.social.twitter} className="hover:text-white transition-colors"><Twitter size={20} /></a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;