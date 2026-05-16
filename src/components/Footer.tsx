import React from 'react';
import { Mail, Github, Linkedin, Heart, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-20 px-6 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Mudassir Safi</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              Specialized in building modern, scalable web applications with cutting-edge technologies. 
              Based in the digital world.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-slate-400">Quick Links</h4>
            <div className="flex flex-col gap-4">
              {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-600 hover:text-black font-medium transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-slate-400">Connect</h4>
            <div className="flex flex-col gap-4">
              {[
                { name: 'Email', icon: Mail, href: 'mailto:samirali.webdev@gmail.com' },
                { name: 'GitHub', icon: Github, href: '#' },
                { name: 'LinkedIn', icon: Linkedin, href: '#' },
                { name: 'WhatsApp', icon: Mail, href: '#' }
              ].map((item) => (
                <a key={item.name} href={item.href} className="flex items-center gap-3 text-slate-600 hover:text-black font-medium transition-colors group">
                  <item.icon className="w-4 h-4 text-slate-400 group-hover:text-black transition-colors" />
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> by Mudassir Safi © 2026
          </div>

          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-900 font-bold hover:gap-4 transition-all duration-300"
          >
            Back to Top
            <ArrowUp className="w-5 h-5 p-1 bg-black text-white rounded-full" />
          </button>
        </div>
      </div>
    </footer>
  );
};
