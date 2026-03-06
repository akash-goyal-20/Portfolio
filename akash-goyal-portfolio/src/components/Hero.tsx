import React from 'react';
import { motion } from 'motion/react';
import { Typewriter } from 'react-simple-typewriter';
import { ChevronRight, Download, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] animate-blob [animation-delay:2s]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-emerald-400 uppercase bg-emerald-400/10 rounded-full border border-emerald-400/20">
            Available for Internships
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 tracking-tight">
            Hi, I'm <span className="text-gradient">{PERSONAL_INFO.name}</span>
          </h1>

          <div className="text-xl md:text-2xl text-slate-400 font-medium mb-10 h-8">
            <Typewriter
              words={[
                'Full Stack Developer',
                'Computer Science Engineer',
                'AI Enthusiast',
                'Problem Solver'
              ]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>

          <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-12 leading-relaxed">
            Building scalable web applications and AI-powered tools with a focus on clean code and exceptional user experiences.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-500/20"
            >
              View Projects <ChevronRight size={20} />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              Download Resume <Download size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-emerald-500 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Scroll</span>
      </motion.div>
    </section>
  );
}
