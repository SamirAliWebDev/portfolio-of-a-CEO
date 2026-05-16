import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Zap, Heart } from 'lucide-react';

const stats = [
  { label: 'CODE QUALITY', value: 97, icon: Award, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'PERFORMANCE', value: 94, icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { label: 'UI/UX DESIGN', value: 90, icon: Heart, color: 'text-rose-600', bg: 'bg-rose-50' },
  { label: 'PROBLEM SOLVING', value: 94, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

export const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-slate-400 font-medium tracking-widest uppercase text-xs"
              >
                About Me
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight"
              >
                I'm a dedicated <span className="text-slate-400">Full Stack Developer</span> with a strong foundation in modern web technologies.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-slate-600 leading-relaxed max-w-xl"
              >
                My professional journey in software engineering began in early 2024, and since then, I've been focused on building scalable, user-centric applications.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-slate-600 leading-relaxed max-w-xl"
              >
                I specialize in Full Stack Development and have successfully delivered multiple complex projects, ranging from business dashboards to high-performance e-commerce platforms. 
                I thrive on solving technical challenges and staying ahead of the AI-driven development curve.
              </motion.p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                'Problem Solver',
                'Full Stack Expert',
                'Quick Learner',
                'Detail-Oriented'
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 text-slate-700 font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  {item}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group flex flex-col gap-6"
              >
                <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-end justify-between">
                    <span className="text-5xl font-bold tracking-tighter text-slate-900 group-hover:scale-110 transition-transform origin-left duration-500">
                      {stat.value}%
                    </span>
                  </div>
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                    {stat.label}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stat.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                    className={`h-full ${stat.color.replace('text', 'bg')}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
