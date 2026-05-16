import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, ChevronRight } from 'lucide-react';

const experiences = [
  {
    role: 'SOFTWARE ENGINEER',
    company: 'FLUXTONX',
    period: 'Aug 2025 - Present',
    details: [
      'Leading the development of complex web systems and ensuring high-performance standards.',
      'Optimizing system architecture',
      'Implementing AI-driven features',
      'Spearheading frontend excellence'
    ],
    isCurrent: true
  },
  {
    role: 'FULL STACK DEVELOPER',
    company: 'QUANT AEONIX',
    period: 'Jan 2025 - July 2025',
    details: [
      'Developed and maintained full-stack web applications with modern architectures.',
      'Architecting scalable systems',
      'Implementing complex frontend features',
      'Collaborating on product strategy'
    ]
  },
  {
    role: 'FULL STACK DEVELOPER',
    company: 'DEVROLIN',
    period: 'March 2024 - Dec 2024',
    details: [
      'Specialized in building end-to-end web applications and high-performance platforms.',
      'Developed real-time dashboards',
      'Integrated 3rd party APIs',
      'Ensured high code quality'
    ]
  },
  {
    role: 'WEB DEVELOPMENT INTERN',
    company: 'TECHNOHACK SOLUTIONS',
    period: 'Feb 2024 - March 2024',
    details: [
      'Gained hands-on experience in modern web development workflows and version control.',
      'Assisted in developing frontend components',
      'Collaborated on debugging projects',
      'Mastered React and Tailwind basics'
    ]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 bg-slate-900 border-y border-white/5 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-indigo-500/10 blur-[120px] -z-0" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col gap-4 mb-20 text-center items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-500 font-medium tracking-widest uppercase text-xs"
          >
            Career Journey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-white tracking-tight"
          >
            Professional <span className="text-slate-500">Experience.</span>
          </motion.h2>
        </div>

        <div className="flex flex-col gap-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="flex flex-col md:flex-row gap-8 bg-white/5 border border-white/10 p-10 rounded-[40px] hover:bg-white/[0.08] transition-all duration-500 group-hover:translate-x-2">
                <div className="flex flex-col gap-4 md:w-1/3">
                  <div className="flex items-center gap-2 text-indigo-400 font-bold tracking-widest text-[10px] uppercase">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-slate-400 font-medium">
                    <Building2 className="w-4 h-4" />
                    {exp.company}
                  </div>
                  {exp.isCurrent && (
                     <span className="w-fit px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-[10px] font-bold tracking-widest border border-indigo-500/20">
                       ACTIVE
                     </span>
                  )}
                </div>

                <div className="flex-1">
                  <ul className="flex flex-col gap-4 text-slate-400">
                    {exp.details.map((detail, idx) => (
                      <li key={idx} className="flex gap-3 leading-relaxed">
                        <ChevronRight className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
