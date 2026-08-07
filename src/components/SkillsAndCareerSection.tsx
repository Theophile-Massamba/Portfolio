import React, { useState } from 'react';
import { EDUCATION_LIST, EXPERIENCE_LIST, SKILL_CATEGORIES, OTHER_FORMATIONS } from '../data/resumeData';
import { Award, GraduationCap, Briefcase, Code, Database, ShieldCheck, BarChart3, Sparkles, Video, CheckCircle2 } from 'lucide-react';

export const SkillsAndCareerSection: React.FC = () => {
  const [activeSkillCategory, setActiveSkillCategory] = useState<number>(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Database': return <Database className="w-4 h-4 text-blue-400" />;
      case 'Code': return <Code className="w-4 h-4 text-amber-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
      case 'BarChart3': return <BarChart3 className="w-4 h-4 text-purple-400" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-sky-400" />;
      case 'Video': return <Video className="w-4 h-4 text-rose-400" />;
      default: return <Award className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <section id="parcours-cv" className="py-20 bg-[#0A0A0B] text-[#EDEDED] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
            Diplômes, Expériences & Compétences
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Parcours Académique & Matrice de Compétences
          </h2>

          <p className="text-white/70 text-base leading-relaxed">
            Diplômé d'une Licence (BAC+5) de l'Université William Booth avec une maîtrise complète des outils logiciels, systèmes d'information, réseaux et analyse décisionnelle.
          </p>
        </div>

        {/* 1. Education & University Degrees Highlight */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600 text-white">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Formation Universitaire & Diplômes</h3>
              <p className="text-xs text-white/50 font-mono">Parcours supérieur à l'Université William Booth de Kinshasa</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDUCATION_LIST.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 relative overflow-hidden group hover:border-indigo-500/40 transition-all shadow-2xl backdrop-blur-sm"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 font-mono font-bold border border-indigo-500/20">
                    {edu.period}
                  </span>
                  <span className="text-white/50 font-mono font-semibold text-[11px]">{edu.institution}</span>
                </div>

                <h4 className="font-bold text-lg text-white group-hover:text-indigo-300 transition-colors">
                  {edu.degree}
                </h4>

                <p className="text-xs font-mono font-bold text-indigo-300/90 uppercase tracking-wide">
                  {edu.option}
                </p>

                <p className="text-xs text-white/70 leading-relaxed pt-1">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Interactive Technical Skills Matrix */}
        <div className="space-y-6 bg-white/5 p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-400" />
                Matrice des Compétences Techniques & Logiciels
              </h3>
              <p className="text-xs text-white/50 font-mono">Évaluation des acquis sur le terrain et en laboratoire universitaire</p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSkillCategory(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                    activeSkillCategory === idx
                      ? 'bg-indigo-600 text-white shadow-md border border-indigo-500/50'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {getCategoryIcon(cat.iconName)}
                  <span>{cat.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Skills Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {SKILL_CATEGORIES[activeSkillCategory].skills.map((skill, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-white flex items-center gap-1.5">
                    {skill.highlight && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    {skill.name}
                  </span>
                  <span className="text-indigo-400 font-mono">{skill.level}%</span>
                </div>

                <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Professional Experience Timeline */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600 text-white">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Expériences Professionnelles de Terrain</h3>
              <p className="text-xs text-white/50 font-mono">Postes occupés en entreprises, médias, ONG et églises</p>
            </div>
          </div>

          <div className="space-y-4">
            {EXPERIENCE_LIST.map((exp, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 shadow-xl backdrop-blur-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-base text-white">{exp.role}</h4>
                    <p className="text-xs text-indigo-300 font-mono font-semibold">{exp.company} • {exp.location}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-black/40 text-white/60 text-xs font-mono font-semibold border border-white/10">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs text-white/70">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-indigo-400 mt-0.5">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.tags.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/60 text-[10px] font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Formations & Certifications Grid */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 space-y-4 shadow-2xl backdrop-blur-sm">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            Formations Complémentaires Certifiées
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {OTHER_FORMATIONS.map((f, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-black/30 border border-white/5 text-white/80 flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
