import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE, ACHIEVEMENTS } from '../constants';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Leadership Experience */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-display font-bold mb-12"
            >
              Leadership <span className="text-emerald-400">Experience</span>
            </motion.h2>
            
            <div className="space-y-12">
              {EXPERIENCE.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400">
                    <exp.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                    <p className="text-emerald-500 font-medium mb-3">{exp.company}</p>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-display font-bold mb-12"
            >
              Key <span className="text-emerald-400">Achievements</span>
            </motion.h2>
            
            <div className="grid gap-6">
              {ACHIEVEMENTS.map((ach, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 glass rounded-3xl flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400">
                    <ach.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{ach.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
