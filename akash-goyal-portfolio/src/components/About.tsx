import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, EDUCATION } from '../constants';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
              About <span className="text-emerald-400">Me</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              {PERSONAL_INFO.about}
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 glass rounded-2xl">
                <h3 className="text-emerald-400 font-bold text-2xl mb-1">9.10</h3>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-bold">Current CGPA</p>
              </div>
              <div className="p-6 glass rounded-2xl">
                <h3 className="text-emerald-400 font-bold text-2xl mb-1">10+</h3>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-bold">Projects Built</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-display font-bold mb-6">Education</h3>
            <div className="space-y-6">
              {EDUCATION.map((edu, i) => (
                <div key={i} className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-emerald-500/30">
                  <div className="absolute left-[-5px] top-0 w-[12px] h-[12px] rounded-full bg-emerald-500" />
                  <h4 className="text-xl font-bold text-slate-200">{edu.institution}</h4>
                  <p className="text-emerald-400 font-medium">{edu.degree}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                    <span>{edu.duration}</span>
                    <span>•</span>
                    <span className="font-bold text-slate-400">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
