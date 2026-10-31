import React from 'react';
import {
  Code2,
  Palette,
  Terminal,
  FileCode2,
  Layout,
  Sparkles,
  Cpu,
  Layers,
  CheckCircle,
  LucideIcon,
} from 'lucide-react';
import { SkillData } from '../types';

interface SkillsProps {
  skills: SkillData[];
}

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Palette,
  Terminal,
  FileCode2,
  Layout,
  Sparkles,
  Cpu,
  Layers,
};

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <section id="skills" className="py-20 relative bg-[#07090f]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/60 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest mb-3">
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Modern tools and technologies I utilize to build responsive websites, automate workflows, and create practical solutions.
          </p>
        </div>

        {/* Skills Grid - Progress-free cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => {
            const IconComponent = iconMap[skill.icon] || Code2;
            return (
              <div
                key={skill.id}
                className="group relative p-6 rounded-2xl bg-[#0b101f]/90 border border-slate-800/90 hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1.5 shadow-lg hover:shadow-blue-500/10 flex flex-col justify-between"
              >
                {/* Glow Backdrop on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-indigo-600/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-950/70 border border-blue-500/30 text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-md shadow-blue-900/20">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-400 border border-slate-800 group-hover:border-blue-500/30 group-hover:text-blue-300 transition-colors">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                    {skill.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Applied in practical projects</span>
                  </div>
                </div>

                {/* Subtitle tag */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Stack Item</span>
                  <span className="text-blue-400">Verified</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on Progress-Free Discipline */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400 font-mono inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/70 border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            Skill representation focuses on practical experience, real-world usage, and ongoing project execution rather than arbitrary percentage meters.
          </p>
        </div>

      </div>
    </section>
  );
};
