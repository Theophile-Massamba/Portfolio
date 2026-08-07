import React from 'react';
import { ArrowRight, Sparkles, Award, MapPin, Mail, Phone, CheckCircle2, ChevronDown, Layers } from 'lucide-react';

interface HeroSectionProps {
  onOpenAiAssistant: () => void;
  onOpenContactModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAiAssistant,
  onOpenContactModal,
}) => {
  const scrollToProjects = () => {
    const el = document.getElementById('projets-majeurs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMatch = () => {
    const el = document.getElementById('match-recruteur');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#0A0A0B] text-[#EDEDED] pt-10 pb-20 overflow-hidden border-b border-white/10">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Recruiter Banner Notice */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Profil Ingénieur Recommandé pour Recrutements & Missions IT</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">
                KONGA MASSAMBA Théophile • Ingénieur BAC +5
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Concepteur de <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-300 to-indigo-400">Systèmes d'Information</span> & Solutions IT Intelligentes
              </h1>
            </div>

            <p className="text-white/70 text-base sm:text-lg leading-relaxed font-normal">
              Titulaire d'un <strong className="text-white font-semibold">Diplôme de Licence (BAC +5)</strong> en Sciences Informatiques et Intelligences Artificielles (Option : Conception de Système d'Information) à l'Université William Booth. 
              Spécialisé en <span className="text-indigo-300 font-medium">modélisation de données, développement web/mobile, vidéosurveillance CCTV, réseaux & analyse de données décisionnelles</span>.
            </p>

            {/* Core Competencies Quick Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                'Conception SI & BDD MySQL',
                'Développement PHP/Web & Adalo',
                'Vidéosurveillance CCTV & NVR',
                'Data Analysis (KoboToolbox & Power BI)',
                'Réseaux & Maintenance',
                'Intelligences Artificielles & Media'
              ].map((tag, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 text-xs font-mono">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Contact Quick Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-white/50 font-mono border-t border-white/10">
              <span className="flex items-center gap-1.5 text-white/80">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                Kinshasa, RDC
              </span>
              <span className="flex items-center gap-1.5 text-white/80">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                massambatheophile01@gmail.com
              </span>
              <span className="flex items-center gap-1.5 text-white/80">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                +243 904 099 008
              </span>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={scrollToProjects}
                className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/20 transition-all flex items-center gap-2 group"
              >
                <span>Explorer mes 4 Projets Majeurs</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToMatch}
                className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-indigo-300 font-semibold text-sm transition-all flex items-center gap-2"
              >
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Tester le Match Recruteur</span>
              </button>

              <button
                onClick={onOpenAiAssistant}
                className="px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 font-semibold text-sm transition-all flex items-center gap-2 font-mono"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Assistant AI</span>
              </button>
            </div>

          </div>

          {/* Profile & Degree Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-white/5 border border-white/10 p-6 shadow-2xl space-y-6 backdrop-blur-sm">
              
              {/* Profile Card Header */}
              <div className="flex items-center gap-4 pb-5 border-b border-white/10">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-indigo-500/40 shadow-lg bg-black/40 flex items-center justify-center text-white font-bold text-2xl">
                  {/* Avatar or Photo Placeholder */}
                  <div className="w-full h-full bg-gradient-to-br from-indigo-900/80 via-slate-900 to-black flex flex-col items-center justify-center text-white">
                    <span className="text-2xl font-black font-mono tracking-widest text-indigo-300">TKM</span>
                    <span className="text-[9px] uppercase font-mono font-semibold text-white/60">Ingénieur</span>
                  </div>
                  <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-black" title="Disponible pour missions & emplois"></div>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-mono font-bold mb-1">
                    <Award className="w-3.5 h-3.5 text-indigo-400" />
                    Ingénieur Diplômé (BAC +5)
                  </div>
                  <h3 className="font-bold text-white text-lg leading-tight">Théophile KONGA MASSAMBA</h3>
                  <p className="text-xs text-white/50 font-mono">Université William Booth • Kinshasa</p>
                </div>
              </div>

              {/* Stats Highlights Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-black/30 border border-white/5">
                  <div className="text-2xl font-black text-indigo-300 font-mono">4 Projets</div>
                  <div className="text-xs text-white/50 font-medium">Majeurs documentés</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/30 border border-white/5">
                  <div className="text-2xl font-black text-indigo-400 font-mono">BAC +5</div>
                  <div className="text-xs text-white/50 font-medium">Licence Conception SI</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/30 border border-white/5">
                  <div className="text-2xl font-black text-emerald-400 font-mono">5+ Ans</div>
                  <div className="text-xs text-white/50 font-medium">Pratique informatique</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/30 border border-white/5">
                  <div className="text-2xl font-black text-amber-300 font-mono">100%</div>
                  <div className="text-xs text-white/50 font-medium">Polyvalent & Autonome</div>
                </div>
              </div>

              {/* Special Guarantee box for recruiters */}
              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-indigo-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Garantie de Valeur pour les Recruteurs
                </div>
                <p className="text-white/70 leading-relaxed">
                  Capacité avérée à mener un projet informatique de la phase d'analyse (Cahier de charges / MERISE) jusqu'au déploiement technique (Bases de données, Réseaux, CCTV, Formations des utilisateurs).
                </p>
              </div>

              {/* Button to Schedule Direct Interview */}
              <button
                onClick={onOpenContactModal}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all text-center block"
              >
                Planifier un Entretien / Recruter Théophile
              </button>

            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="pt-12 text-center">
          <button
            onClick={scrollToProjects}
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-white/40 hover:text-white transition-colors"
          >
            <span>Découvrir le détail des 4 grands projets</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-indigo-400" />
          </button>
        </div>

      </div>
    </section>
  );
};
