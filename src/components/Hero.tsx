import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-24 px-6 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-100/50 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-blue-50/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full border border-emerald-100 text-sm font-medium w-fit"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for new opportunities
          </motion.div>

          <div className="flex flex-col gap-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 font-medium tracking-[0.2em] uppercase text-sm"
            >
              Software Engineer
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-bold tracking-tight text-slate-900 leading-[0.9]"
            >
              Building digital <br />
              <span className="text-slate-400">experiences.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed"
          >
            Full Stack Developer specializing in building high-performance 
            digital experiences with modern technologies. 
            Focused on scalability and user-centric design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button className="px-8 py-4 bg-black text-white rounded-xl font-medium flex items-center gap-2 hover:bg-slate-800 transition-all group">
              Explore My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-xl font-medium hover:bg-slate-50 transition-all">
              Let's Talk
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-6"
          >
            {[
              { icon: Github, href: 'https://github.' },
              { icon: Linkedin, href: '#' },
              { icon: Mail, href: 'mailto:contact@mudassir.dev' }
            ].map(({ icon: Icon, href }, i) => (
              <a 
                key={i} 
                href={href} 
                className="text-slate-400 hover:text-black transition-colors"
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative aspect-square max-w-[500px] mx-auto lg:ml-auto w-full group"
        >
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 2, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-full h-full relative"
          >
            <div className="absolute inset-0 bg-slate-200 rounded-[50px] rotate-6 group-hover:rotate-0 transition-all duration-700 -z-10" />
            <div className="absolute inset-0 bg-black rounded-[50px] -rotate-3 group-hover:rotate-0 transition-all duration-700 -z-10" />
            <div className="w-full h-full bg-slate-100 rounded-[50px] border border-slate-200 flex items-center justify-center overflow-hidden">
               {/* Character/Avatar placeholder or generic tech grid */}
               <div className="grid grid-cols-4 gap-4 p-8 opacity-20 transform -rotate-12 scale-150">
                 {Array.from({ length: 16 }).map((_, i) => (
                   <div key={i} className="w-full aspect-square bg-slate-400 rounded-2xl" />
                 ))}
               </div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-9xl font-bold text-slate-200 select-none">MS</span>
               </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
