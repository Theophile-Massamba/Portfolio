import React, { useState } from 'react';
import { RECRUITER_ROLES_MATCH } from '../data/recruiterRolesData';
import { ShieldCheck, CheckCircle2, ArrowRight, Award, Sparkles, Layers, PhoneCall } from 'lucide-react';

interface RecruiterMatchSectionProps {
  onOpenContactModal: () => void;
}

export const RecruiterMatchSection: React.FC<RecruiterMatchSectionProps> = ({ onOpenContactModal }) => {
  const [selectedRoleId, setSelectedRoleId] = useState<string>('si-architect');

  const activeRole = RECRUITER_ROLES_MATCH.find(r => r.id === selectedRoleId) || RECRUITER_ROLES_MATCH[0];

  return (
    <section id="match-recruteur" className="py-20 bg-[#0A0A0B] text-[#EDEDED] relative border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            Outil d'Évaluation pour Recruteurs & RH
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Simulateur d'Adéquation Poste / Candidat
          </h2>

          <p className="text-white/70 text-base leading-relaxed">
            Sélectionnez le poste que vous cherchez à pourvoir au sein de votre entreprise pour voir instantanément le score de correspondance, les compétences clés associées et le pitch de recrutement personnalisé.
          </p>
        </div>

        {/* Interactive Match Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Role Selection Sidebar */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white/40 px-1">
              Choisissez le poste de votre offre d'emploi :
            </h3>

            <div className="space-y-2">
              {RECRUITER_ROLES_MATCH.map((role) => {
                const isSelected = role.id === selectedRoleId;
                return (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRoleId(role.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-indigo-500/15 border-indigo-500/50 shadow-lg text-white'
                        : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/70 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm">{role.roleTitle}</div>
                      <div className="text-xs text-white/50 mt-0.5 line-clamp-1">{role.tagline}</div>
                    </div>

                    <div className={`px-2.5 py-1 rounded-xl font-mono font-extrabold text-xs shrink-0 ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-white/10 text-white/60'
                    }`}>
                      {role.matchScore}%
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Role Match Detail Box */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-sm">
            
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Header Result Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <span className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">Résultat d'Adéquation</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">{activeRole.roleTitle}</h3>
              </div>

              <div className="flex items-center gap-3 bg-black/40 px-4 py-2 rounded-2xl border border-white/10">
                <div className="text-3xl font-mono font-black text-indigo-300">
                  {activeRole.matchScore}%
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-mono uppercase font-bold text-white/40">Match RH</div>
                  <div className="text-xs font-bold text-emerald-400">Excellente Compatibilité</div>
                </div>
              </div>
            </div>

            {/* Top Capabilities Checklist */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-white/50 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-400" />
                Compétences Majeures Validées
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeRole.topCapabilities.map((cap, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-black/30 border border-white/5 text-xs text-white/90 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Matched Projects Badges */}
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-white/50 uppercase tracking-wider">Projets Concrets Correspondants</span>
              <div className="flex flex-wrap gap-2">
                {activeRole.matchedProjects.map((p, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-semibold flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-400" />
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Tailored HR Pitch Box */}
            <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 space-y-2">
              <div className="flex items-center gap-2 font-bold text-xs text-indigo-200">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Pourquoi Théophile est le meilleur choix pour votre équipe :
              </div>
              <p className="text-white/80 text-xs leading-relaxed italic">
                "{activeRole.whyHireArgument}"
              </p>
            </div>

            {/* Next Step Call to Action */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div className="text-xs text-white/60">
                <strong className="text-white">Recommandation :</strong> {activeRole.recommendedNextStep}
              </div>

              <button
                onClick={onOpenContactModal}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Programmer un Entretien</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
