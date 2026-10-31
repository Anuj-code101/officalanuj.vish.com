import React from 'react';
import { Globe, Smartphone, Bot, Compass, CheckCircle2, ArrowRight } from 'lucide-react';
import { ServiceData } from '../types';
import { DEFAULT_SERVICES } from '../data/defaultData';

export const Services: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Globe: <Globe className="w-6 h-6" />,
    Smartphone: <Smartphone className="w-6 h-6" />,
    Bot: <Bot className="w-6 h-6" />,
    Compass: <Compass className="w-6 h-6" />,
  };

  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/60 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest mb-3">
            <span>Specializations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">I Do</span>
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Providing tailored web creation, responsive interfaces, and digital directory solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DEFAULT_SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="p-8 rounded-2xl bg-[#0c1222]/80 border border-slate-800/90 hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1 shadow-xl hover:shadow-blue-500/10 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-2xl group-hover:bg-blue-600/10 transition-colors pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-900/60 to-purple-950/60 border border-blue-500/30 text-blue-400 flex items-center justify-center group-hover:scale-105 group-hover:border-blue-400/50 transition-all shadow-md">
                    {iconMap[service.icon] || <Globe className="w-6 h-6" />}
                  </div>
                  <span className="font-mono text-2xl font-bold text-slate-600 group-hover:text-blue-500/60 transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors mb-3">
                  {service.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Quality Assured
                </span>
                <a
                  href="#contact"
                  className="text-xs font-semibold text-blue-400 group-hover:text-blue-300 flex items-center gap-1 group-hover:translate-x-1 transition-all"
                >
                  <span>Discuss Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
