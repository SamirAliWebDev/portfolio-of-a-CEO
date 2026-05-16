import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'MEDORYX',
    description: 'Smart AI-based learning and doctor-patient consultancy platform. Features intelligent scheduling, real-time consultation, and AI-driven health insights.',
    tags: ['REACT', 'AI', 'VECTOR DB', 'EMBEDDING'],
    color: 'bg-indigo-600',
    imageBg: 'bg-indigo-50'
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-slate-400 font-medium tracking-widest uppercase text-xs"
          >
            Recent Works
          </motion.div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl font-bold text-slate-900 leading-tight"
            >
              Explore My Latest <br />
              <span className="text-slate-400">Creations.</span>
            </motion.h2>
            <motion.p
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               className="text-slate-500 max-w-sm"
            >
              Building scalable solutions with a focus on performance and user experience.
            </motion.p>
          </div>
        </div>

        <div className="flex flex-col gap-32">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center group"
            >
              <div className={`relative aspect-[4/3] rounded-[60px] overflow-hidden ${project.imageBg} border border-slate-100 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-700`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent z-10" />
                  <div className="text-9xl font-bold text-slate-200 select-none group-hover:scale-110 group-hover:rotate-3 transition-transform duration-700">
                    {project.title.slice(0, 2)}
                  </div>
                  
                  {/* Decorative Project Elements */}
                  <div className="absolute bottom-12 right-12 w-24 h-24 bg-white rounded-3xl shadow-xl shadow-slate-200 flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform duration-700">
                    <ExternalLink className="w-8 h-8 text-slate-400" />
                  </div>
              </div>

              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-4">
                  <span className="text-6xl font-bold tracking-tighter text-slate-100">{project.id}</span>
                  <div className="h-px flex-1 bg-slate-100" />
                </div>
                
                <div className="flex flex-col gap-4">
                  <h3 className="text-4xl font-bold text-slate-900 tracking-tight">{project.title}</h3>
                  <p className="text-xl text-slate-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-400 tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 mt-4">
                  <button className="px-8 py-4 bg-black text-white rounded-2xl font-medium flex items-center gap-2 hover:bg-slate-800 transition-all group/btn">
                    View Project
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                  <a href="#" className="p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors">
                    <Github className="w-6 h-6 text-slate-600" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="p-16 rounded-[60px] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center text-center gap-6 bg-slate-50/30"
          >
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm">
                <span className="animate-pulse w-4 h-4 rounded-full bg-slate-300" />
            </div>
            <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-slate-900">NEXT BIG THING</h3>
                <p className="text-slate-500">Currently working on something amazing...</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
