import React from 'react';
import { ArrowRight, Mail, Sparkles, Terminal, CheckCircle2 } from 'lucide-react';
import { ProfileData } from '../types';

interface HeroProps {
  profile: ProfileData;
}

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden w-full"
    >
      {/* Background Graphic Grid and Radial Ambient Lights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/15 via-indigo-600/15 to-purple-600/15 blur-[100px] sm:blur-[120px] rounded-full" />
        <div className="absolute bottom-10 left-0 w-60 h-60 sm:w-72 sm:h-72 bg-blue-500/10 blur-[80px] rounded-full" />
        <div className="absolute top-20 right-0 w-60 h-60 sm:w-80 sm:h-80 bg-purple-500/10 blur-[90px] rounded-full" />

        {/* Developer Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{
            backgroundImage: `radial-gradient(rgba(56, 189, 248, 0.4) 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 text-xs font-medium tracking-wide mb-5 shadow-sm shadow-blue-900/30 backdrop-blur-sm max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="truncate">Available for Web Projects &amp; Collaborations</span>
              <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            </div>

            {/* Large Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.15] break-words">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                {profile.fullName}
              </span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-lg sm:text-2xl font-semibold text-blue-300/90 font-mono mb-5 flex flex-wrap items-center justify-center md:justify-start gap-2 break-words">
              <span>{profile.headline}</span>
            </h2>

            {/* Introduction */}
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed mb-8">
              I am passionate about technology and dedicated to making digital services simple, accessible, and convenient for everyone.
            </p>

            {/* Two Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-[#0f172a]/90 hover:bg-[#1e293b] text-slate-200 hover:text-white font-semibold text-xs sm:text-sm tracking-wide border border-slate-700/80 hover:border-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Highlights Pill row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 mt-8 pt-6 sm:pt-8 border-t border-slate-800/80 w-full max-w-xl text-left">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300 font-medium">BCA Student</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300 font-medium">AI Enthusiast</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300 font-medium">Digital Hubs</span>
              </div>
            </div>
          </div>

          {/* Right Column: Developer Code Terminal & Tech Hologram Card (Side-by-side on desktop mode) */}
          <div className="md:col-span-5 flex justify-center w-full mt-6 md:mt-0">
            <div className="relative w-full max-w-md">
              {/* Decorative back glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-30 animate-pulse pointer-events-none" />

              {/* Developer Terminal Box */}
              <div className="relative rounded-2xl bg-[#0b101e]/95 border border-slate-700/70 shadow-2xl overflow-hidden backdrop-blur-xl w-full">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#080d19] border-b border-slate-800">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    <span>anuj-developer.sh</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                    ONLINE
                  </span>
                </div>

                {/* Terminal Body */}
                <div className="p-4 sm:p-5 font-mono text-xs leading-relaxed space-y-3">
                  <div className="text-slate-400">
                    <span className="text-purple-400">$</span> whoami
                  </div>
                  
                  {/* Whoami Profile Card with photo */}
                  <div className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-[#070b16] border border-blue-900/40 w-full overflow-hidden">
                    <div className="w-12 h-14 sm:w-14 sm:h-16 rounded-lg overflow-hidden border border-blue-500/50 shadow-md shrink-0">
                      <img
                        src={profile.avatarUrl}
                        alt={profile.fullName}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-blue-300 font-bold text-sm block truncate">{profile.fullName}</span>
                      <p className="text-slate-400 text-[11px] mt-0.5 leading-tight line-clamp-2">{profile.headline}</p>
                      <span className="inline-block mt-1 text-[10px] text-emerald-400 font-mono">
                        ● Verified Portfolio
                      </span>
                    </div>
                  </div>

                  <div className="text-slate-400 pt-1">
                    <span className="text-purple-400">$</span> cat interests.json
                  </div>
                  <div className="bg-[#060a14] p-2.5 sm:p-3 rounded-xl border border-slate-800/80 text-[10px] sm:text-[11px] space-y-1 overflow-x-auto">
                    <p className="text-slate-300">
                      <span className="text-blue-300">"academic"</span>: <span className="text-emerald-300">"{profile.educationDegree}"</span>,
                    </p>
                    <p className="text-slate-300">
                      <span className="text-blue-300">"skills"</span>: [<span className="text-amber-300">"Web Dev"</span>, <span className="text-amber-300">"JavaScript"</span>, <span className="text-amber-300">"Python"</span>, <span className="text-amber-300">"AI Tools"</span>],
                    </p>
                    <p className="text-slate-300">
                      <span className="text-blue-300">"mission"</span>: <span className="text-indigo-300">"Making digital services accessible"</span>
                    </p>
                  </div>

                  <div className="text-slate-400 pt-1">
                    <span className="text-purple-400">$</span> git status
                  </div>
                  <div className="space-y-1.5 pl-2 sm:pl-3 text-[10px] sm:text-[11px]">
                    <a
                      href="https://anuj-code101.github.io/Digital-Seva-Hub/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                      <span className="truncate">Active project: Digital Seva Hub (Live)</span>
                    </a>
                    <a
                      href="https://anuj-code101.github.io/UP-Digital-Seva-Portal/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                      <span className="truncate">Active project: UP Digital Seva Portal (Live)</span>
                    </a>
                  </div>

                  {/* Quick Tech Badges */}
                  <div className="pt-2 sm:pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                    {['HTML5', 'CSS3', 'JavaScript', 'Python', 'AI Tools', 'Responsive Design'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-blue-950/40 text-blue-300 border border-blue-900/40 text-[9px] sm:text-[10px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
