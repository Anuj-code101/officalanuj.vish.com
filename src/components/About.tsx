import React from 'react';
import { GraduationCap, Briefcase, Calendar, Sparkles, Monitor, Code2, Compass } from 'lucide-react';
import { ProfileData } from '../types';

interface AboutProps {
  profile: ProfileData;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  return (
    <section id="about" className="py-16 sm:py-20 relative w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/60 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest mb-3">
            <span>Discover My Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Driven by curiosity, practical coding, and solving real-world challenges through accessible digital tools.
          </p>
        </div>

        {/* Top Split: Professional Intro & Profile Snapshot */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mb-14 sm:mb-16">
          
          {/* Main Bio Card */}
          <div className="md:col-span-7 lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-[#0c1222]/80 border border-slate-800/80 shadow-xl relative overflow-hidden backdrop-blur-md flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-3xl pointer-events-none rounded-full" />
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Who I Am</h3>
              </div>
              <p className="text-slate-300 text-sm sm:text-lg leading-relaxed mb-6">
                {profile.bio}
              </p>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed font-mono">
                <span className="text-purple-400 font-semibold block sm:inline">// Personal Philosophy: </span>
                <span className="text-slate-400">
                  Technology should remove barriers, not create them. My focus is on creating web interfaces that are easy to navigate, rapid to load, and genuinely helpful to citizens and everyday users.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 mt-6 border-t border-slate-800/80">
              <div>
                <span className="text-[11px] sm:text-xs font-mono text-slate-400 block">Location</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-200">India</span>
              </div>
              <div>
                <span className="text-[11px] sm:text-xs font-mono text-slate-400 block">Study</span>
                <span className="text-xs sm:text-sm font-semibold text-blue-400">BCA Degree</span>
              </div>
              <div>
                <span className="text-[11px] sm:text-xs font-mono text-slate-400 block">AI Workflow</span>
                <span className="text-xs sm:text-sm font-semibold text-purple-400">1+ Years</span>
              </div>
              <div>
                <span className="text-[11px] sm:text-xs font-mono text-slate-400 block">Computer Exp</span>
                <span className="text-xs sm:text-sm font-semibold text-emerald-400">6+ Years</span>
              </div>
            </div>
          </div>

          {/* Quick Info & Avatar Card */}
          <div className="md:col-span-5 lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#0e162a]/95 to-[#090e1a]/95 border border-blue-900/50 shadow-2xl flex flex-col items-center text-center justify-center relative group">
            <div className="relative mb-5">
              <div className="w-36 h-44 sm:w-44 sm:h-52 rounded-2xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 p-[2px] shadow-2xl shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all overflow-hidden">
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="w-full h-full object-cover object-top rounded-[14px] group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute -bottom-2.5 right-1 px-3 py-1 rounded-full bg-[#080d1a] border border-emerald-500/50 text-emerald-400 text-[10px] font-mono font-semibold flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Active Developer
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-0.5">{profile.fullName}</h3>
            <p className="text-xs font-mono text-blue-300 mb-4">{profile.headline}</p>

            <div className="w-full pt-4 border-t border-slate-800/80 flex flex-col gap-2.5 text-xs text-left">
              <div className="flex items-center justify-between gap-2 py-0.5">
                <span className="text-slate-400 shrink-0">Email:</span>
                <span className="text-slate-200 font-mono text-[11px] truncate">{profile.email}</span>
              </div>
              <div className="flex items-center justify-between gap-2 py-0.5">
                <span className="text-slate-400 shrink-0">Phone:</span>
                <span className="text-slate-200 font-mono text-[11px]">{profile.phone}</span>
              </div>
              <div className="flex items-center justify-between gap-2 py-0.5">
                <span className="text-slate-400 shrink-0">WhatsApp:</span>
                <span className="text-emerald-400 font-mono text-[11px]">{profile.whatsapp}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div id="education" className="mb-14 sm:mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Education</h3>
              <p className="text-xs text-slate-400 font-mono">Academic Background &amp; Computer Studies</p>
            </div>
          </div>

          <div className="p-5 sm:p-8 rounded-2xl bg-[#0b1020]/90 border border-slate-800 hover:border-purple-500/30 transition-all shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="text-base sm:text-xl font-bold text-white">
                      {profile.educationDegree}
                    </h4>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800/40">
                      {profile.educationStatus}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Comprehensive study encompassing Software Principles, Web Technologies, Database Systems, Computer Architecture, and Modern Programming.
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400 self-start md:self-center shrink-0">
                <Calendar className="w-3.5 h-3.5 text-purple-400" />
                <span>Present</span>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <div id="experience">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Experience &amp; Highlights</h3>
              <p className="text-xs text-slate-400 font-mono">Technical Milestones &amp; Practical Immersion</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {/* Card 1: 1 Year AI Tools */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0c1222]/80 border border-slate-800 hover:border-blue-500/40 hover:-translate-y-1 transition-all shadow-md group">
              <div className="w-10 h-10 rounded-xl bg-blue-950/80 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono text-blue-400 uppercase tracking-wider block mb-1">AI Productivity</span>
              <h4 className="text-base sm:text-lg font-bold text-white mb-2">{profile.experienceAi}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Utilizing modern generative AI workflows, intelligent prompt crafting, code assistants, and automated productivity tools.
              </p>
            </div>

            {/* Card 2: 6 Year Computer Experience */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0c1222]/80 border border-slate-800 hover:border-indigo-500/40 hover:-translate-y-1 transition-all shadow-md group">
              <div className="w-10 h-10 rounded-xl bg-indigo-950/80 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                <Monitor className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono text-indigo-400 uppercase tracking-wider block mb-1">Core Tech Foundation</span>
              <h4 className="text-base sm:text-lg font-bold text-white mb-2">{profile.experienceComputer}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Deep familiarity with computer systems, operating environments, software utilities, networking basics, and hardware essentials.
              </p>
            </div>

            {/* Card 3: Practical learning in website creation */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0c1222]/80 border border-slate-800 hover:border-purple-500/40 hover:-translate-y-1 transition-all shadow-md group">
              <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-500/30 text-purple-400 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono text-purple-400 uppercase tracking-wider block mb-1">Web Development</span>
              <h4 className="text-base sm:text-lg font-bold text-white mb-2">{profile.experienceWeb}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Hands-on building of responsive web structures, semantic layouts, DOM scripting, and responsive UI components.
              </p>
            </div>

            {/* Card 4: Interest in digital services and technology */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#0c1222]/80 border border-slate-800 hover:border-emerald-500/40 hover:-translate-y-1 transition-all shadow-md group">
              <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider block mb-1">Digital Services</span>
              <h4 className="text-base sm:text-lg font-bold text-white mb-2">{profile.experienceServices}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Exploring e-governance tools, citizen digital hubs, and streamlining public online services for faster accessibility.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
