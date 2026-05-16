import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, MessageSquare, Send, ArrowRight } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
          <div className="flex flex-col justify-between gap-12">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-slate-400 font-medium tracking-widest uppercase text-xs"
                >
                  Build Impact
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight tracking-tight"
                >
                  Have a project in <br />
                  <span className="text-slate-400">mind?</span>
                </motion.h2>
                <motion.p
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   viewport={{ once: true }}
                   className="text-xl text-slate-600 max-w-lg leading-relaxed"
                >
                  I'm available for freelance work and always excited to collaborate on <span className="text-black font-bold">innovative ideas</span>.
                </motion.p>
              </div>

              <div className="flex flex-col gap-6">
                {[
                  { label: 'Email Me', value: 'samirali.webdev@gmail.com', icon: Mail, href: 'mailto:samirali.webdev@gmail.com' },
                  { label: 'GitHub', value: '@mudassirsafi', icon: Github, href: 'https://github.com' },
                  { label: 'WhatsApp', value: '+1 (234) 567-890', icon: MessageSquare, href: '#' }
                ].map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-6 p-6 rounded-3xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</span>
                      <span className="text-lg font-bold text-slate-900">{item.value}</span>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-slate-300 group-hover:text-black group-hover:translate-x-1 transition-all" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-12 lg:p-16 rounded-[60px] border border-slate-100 flex flex-col gap-10"
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">START A CONVERSATION</h3>
              <p className="text-slate-500">I'll get back to you within 24 hours.</p>
            </div>

            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase ml-1">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-5 bg-white rounded-2xl border border-slate-200 focus:border-black focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase ml-1">Your Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-6 py-5 bg-white rounded-2xl border border-slate-200 focus:border-black focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase ml-1">Project Budget (USD)</label>
                <select className="w-full px-6 py-5 bg-white rounded-2xl border border-slate-200 focus:border-black appearance-none focus:outline-none transition-colors">
                  <option>$1,000 - $3,000</option>
                  <option>$3,000 - $5,000</option>
                  <option>$5,000 - $10,000</option>
                  <option>$10,000+</option>
                </select>
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase ml-1">Tell me about your project...</label>
                <textarea 
                  rows={4}
                  placeholder="Describe your vision..."
                  className="w-full px-6 py-5 bg-white rounded-2xl border border-slate-200 focus:border-black focus:outline-none transition-colors resize-none"
                />
              </div>

              <button className="w-full py-6 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-200 transition-all group">
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
