import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock } from 'lucide-react';

const jobs = [
    { title: "Senior AI Engineer", type: "Full-time", location: "Remote / Lahore", salary: "$120k - $150k" },
    { title: "Cloud Architect (AWS)", type: "Full-time", location: "Lahore", salary: "$100k - $130k" },
    { title: "React Developer", type: "Contract", location: "Remote", salary: "$80k - $100k" }
];

const Careers = () => (
    <div className="pt-20 bg-slate-950 text-white min-h-screen">
        <section className="py-20 text-center container mx-auto px-6">
            <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-5xl font-bold mb-6">
                Carrers at <span className="text-blue-500">DevX</span>
            </motion.h1>
            <p className="text-gray-400 max-w-2xl mx-auto mb-12">We’re looking for innovators, thinkers, and builders to help us shape the future of AI and Cloud technology.</p>

            <div className="space-y-6 max-w-4xl mx-auto text-left">
                {jobs.map((job, i) => (
                    <motion.div key={i} whileHover={{ x: 10 }} className="p-6 bg-slate-900 border border-white/5 rounded-2xl flex justify-between items-center group cursor-pointer hover:border-blue-500/50">
                        <div>
                            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{job.title}</h3>
                            <div className="flex gap-4 text-sm text-gray-500">
                                <span className="flex items-center gap-1"><Briefcase size={14} /> {job.type}</span>
                                <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                            </div>
                        </div>
                        <button className="bg-blue-600 px-6 py-2 rounded-full text-sm font-bold">Apply Now</button>
                    </motion.div>
                ))}
            </div>
        </section>
    </div>
);

export default Careers;