import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Cloud, Infinity } from 'lucide-react';

const technologies = [
  {
    category: 'Frontend',
    icon: Code2,
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    color: 'border-blue-200 bg-blue-50/50',
    iconColor: 'text-blue-500'
  },
  {
    category: 'Backend',
    icon: Server,
    items: ['Node.js', 'Python', 'MongoDB', 'PostgreSQL'],
    color: 'border-emerald-200 bg-emerald-50/50',
    iconColor: 'text-emerald-500'
  },
  {
    category: 'Cloud',
    icon: Cloud,
    items: ['AWS', 'Docker', 'Kubernetes'],
    color: 'border-sky-200 bg-sky-50/50',
    iconColor: 'text-sky-500'
  },
  {
    category: 'CI/CD',
    icon: Infinity,
    items: ['GitHub Actions', 'Jenkins', 'Vercel'],
    color: 'border-purple-200 bg-purple-50/50',
    iconColor: 'text-purple-500'
  }
];

export const TechStack = () => {
  return (
    <section id="tech" className="py-32 px-6 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-12 mb-20">
          <div className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-slate-400 font-medium tracking-widest uppercase text-xs"
            >
              Expertise
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl font-bold text-slate-900"
            >
              My Tech <span className="text-slate-400">Stack.</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 rounded-[40px] border ${tech.color} group hover:bg-white hover:border-transparent hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500`}
            >
              <div className={`w-16 h-16 rounded-[24px] bg-white border border-slate-100 flex items-center justify-center mb-10 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 shadow-sm`}>
                <tech.icon className={`w-8 h-8 ${tech.iconColor}`} />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-6">{tech.category}</h3>
              
              <div className="flex flex-wrap gap-2">
                {tech.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 bg-white/50 backdrop-blur-sm border border-slate-100 rounded-xl text-sm font-medium text-slate-600 group-hover:bg-slate-50 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
