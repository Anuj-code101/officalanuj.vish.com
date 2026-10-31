import React from 'react';
import { ExternalLink, Github, Sparkles, Clock, Globe, ArrowUpRight } from 'lucide-react';
import { ProjectData } from '../types';

interface ProjectsProps {
  projects: ProjectData[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <section id="projects" className="py-20 relative bg-[#07090f]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/60 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest mb-3">
            <span>Portfolio Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="mt-3 text-slate-400 text-base">
            Real-world websites and web solutions designed with responsiveness, accessibility, and clean code.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col justify-between group ${
                project.isUpcoming
                  ? 'bg-[#0a0e1c]/70 border-slate-800/80 hover:border-slate-700'
                  : 'bg-[#0c1222]/90 border-slate-800/90 hover:border-blue-500/40 shadow-xl hover:shadow-blue-500/10'
              }`}
            >
              {/* Project Preview Image / Banner */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-slate-800">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback visual if external image fails
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1222] via-transparent to-black/30" />

                {/* Badge status */}
                <div className="absolute top-4 left-4">
                  {project.isUpcoming ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-amber-950/80 text-amber-300 border border-amber-600/30 backdrop-blur-md">
                      <Clock className="w-3.5 h-3.5" />
                      In Development
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-950/80 text-emerald-300 border border-emerald-600/30 backdrop-blur-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live Website
                    </span>
                  )}
                </div>

                {project.liveUrl && (
                  <div className="absolute top-4 right-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-black/60 hover:bg-blue-600 text-white backdrop-blur-md border border-white/10 transition-colors"
                      title="Visit Project"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tags */}
                  {project.tags && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.split(',').map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900/90 text-blue-300 border border-slate-800"
                        >
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Working Action Buttons */}
                <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold tracking-wide shadow-md shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Visit Project</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
                    </a>
                  ) : (
                    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-slate-400 text-xs font-mono border border-slate-800">
                      <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      <span>Launching Soon</span>
                    </div>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-medium border border-slate-800 hover:border-slate-700 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
