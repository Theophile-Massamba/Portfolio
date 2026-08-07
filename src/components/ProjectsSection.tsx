import React, { useState } from 'react';
import { FLAGSHIP_PROJECTS } from '../data/projectsData';
import { Project } from '../types';
import { Play, ArrowRight, ShieldCheck, Database, BarChart3, Smartphone, Sparkles, CheckCircle2 } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  const filteredProjects = activeCategoryFilter === 'all'
    ? FLAGSHIP_PROJECTS
    : FLAGSHIP_PROJECTS.filter(p => p.category === activeCategoryFilter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Security & IoT':
        return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
      case 'Information Systems':
        return <Database className="w-4 h-4 text-blue-400" />;
      case 'Data Analytics':
        return <BarChart3 className="w-4 h-4 text-purple-400" />;
      case 'Mobile & Web':
        return <Smartphone className="w-4 h-4 text-amber-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-sky-400" />;
    }
  };

  return (
    <section id="projets-majeurs" className="py-20 bg-[#0A0A0B] text-[#EDEDED] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            Réalisations Techniques Majeures
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Les 4 Plus Gros Projets Informatiques de Théophile
          </h2>
          
          <p className="text-white/70 text-base leading-relaxed">
            Ces 4 projets démontrent la maîtrise complète du cycle de vie logiciel, des réseaux sécurisés, de la modélisation de bases de données et de l'analyse de données stratégique.
            Cliquez sur un projet pour tester son <strong className="text-indigo-300 font-medium">simulateur interactif en direct</strong>.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveCategoryFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                activeCategoryFilter === 'all'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 border border-indigo-500/50'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              Tous les 4 Projets
            </button>
            <button
              onClick={() => setActiveCategoryFilter('Security & IoT')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                activeCategoryFilter === 'Security & IoT'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 border border-emerald-500/50'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              1. Sécurité & CCTV
            </button>
            <button
              onClick={() => setActiveCategoryFilter('Information Systems')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                activeCategoryFilter === 'Information Systems'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 border border-indigo-500/50'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <Database className="w-3.5 h-3.5 text-indigo-400" />
              2. SI & ERP
            </button>
            <button
              onClick={() => setActiveCategoryFilter('Data Analytics')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                activeCategoryFilter === 'Data Analytics'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20 border border-purple-500/50'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-purple-400" />
              3. Data Analytics & ONG
            </button>
            <button
              onClick={() => setActiveCategoryFilter('Mobile & Web')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                activeCategoryFilter === 'Mobile & Web'
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20 border border-amber-500/50'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 text-amber-400" />
              4. Web & Mobile
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/40 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col justify-between"
            >
              {/* Card Header Image Banner */}
              <div className="relative h-56 overflow-hidden bg-black/40">
                <img
                  src={project.featuredImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75 group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-transparent"></div>

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-md bg-indigo-600 text-white text-xs font-mono font-bold tracking-wide uppercase shadow-md">
                    {project.badge}
                  </span>
                  <span className="px-3 py-1 rounded-md bg-black/80 text-white/90 border border-white/10 text-xs font-mono font-semibold flex items-center gap-1.5 backdrop-blur-md">
                    {getCategoryIcon(project.category)}
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Client Tag */}
                <div className="absolute bottom-3 left-4 right-4 text-xs font-mono text-white/70 flex items-center gap-1.5 bg-black/80 backdrop-blur-md p-2 rounded-lg border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">Client / Cadre : <strong className="text-white">{project.clientOrOrg}</strong></span>
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-indigo-300/90 tracking-wide uppercase">
                    {project.subtitle}
                  </p>
                  <p className="text-white/70 text-sm leading-relaxed pt-1">
                    {project.summary}
                  </p>
                </div>

                {/* Key Impact Metrics Pills Grid */}
                <div className="grid grid-cols-3 gap-2 py-2 bg-black/30 rounded-xl p-3 border border-white/5">
                  {project.impactMetrics.map((m, idx) => (
                    <div key={idx} className="text-center font-mono">
                      <div className="text-base sm:text-lg font-black text-white">{m.value}</div>
                      <div className="text-[10px] text-white/50 font-medium truncate" title={m.label}>{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Tags */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-white/40 uppercase tracking-wider">Technologies Utilisées</span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80 text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="w-full py-3 px-4 rounded-xl bg-indigo-500/10 hover:bg-indigo-600 border border-indigo-500/30 text-indigo-300 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2 group/btn shadow-md"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-indigo-400 group-hover/btn:text-white" />
                    <span>Lancer la Démo Interactive & Reconstitution</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
