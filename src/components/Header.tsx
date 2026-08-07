import React, { useState } from 'react';
import { Briefcase, Bot, FileText, Phone, Sparkles, Menu, X, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenAiAssistant: () => void;
  onOpenCvModal: () => void;
  onOpenContactModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAiAssistant,
  onOpenCvModal,
  onOpenContactModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0B]/90 backdrop-blur-md border-b border-white/10 text-[#EDEDED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-lg border border-indigo-500/30 font-mono shadow-inner">
            TK
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg tracking-tight text-white">Théophile KONGA M.</h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                BAC +5 IA
              </span>
            </div>
            <p className="text-xs text-white/50 font-mono">Ingénieur Système d'Information & Projets</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/60">
          <button
            onClick={() => scrollToSection('projets-majeurs')}
            className="hover:text-white transition-colors flex items-center gap-1.5 text-indigo-400 border-b border-transparent hover:border-indigo-400 pb-0.5"
          >
            <Briefcase className="w-4 h-4 text-indigo-400" />
            4 Projets Majeurs
          </button>
          <button
            onClick={() => scrollToSection('match-recruteur')}
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Match Recruteur
          </button>
          <button
            onClick={() => scrollToSection('parcours-cv')}
            className="hover:text-white transition-colors"
          >
            Parcours & Compétences
          </button>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenAiAssistant}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 hover:text-white text-xs font-semibold font-mono transition-all group"
          >
            <Sparkles className="w-4 h-4 text-indigo-400 group-hover:rotate-12 transition-transform" />
            <span>Assistant IA Recruteur</span>
          </button>

          <button
            onClick={onOpenCvModal}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-xs font-semibold font-mono transition-all"
          >
            <FileText className="w-4 h-4 text-white/50" />
            <span>CV PDF</span>
          </button>

          <button
            onClick={onOpenContactModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Entretien</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenAiAssistant}
            className="p-2 rounded-xl bg-indigo-500/10 text-indigo-300 border border-indigo-500/30"
            title="Assistant IA"
          >
            <Bot className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white/5 text-white/80 border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0B] border-b border-white/10 px-4 py-5 space-y-4 text-sm font-medium">
          <button
            onClick={() => scrollToSection('projets-majeurs')}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-white/5 text-white/80 flex items-center gap-2"
          >
            <Briefcase className="w-4 h-4 text-indigo-400" />
            Les 4 Plus Gros Projets
          </button>
          <button
            onClick={() => scrollToSection('match-recruteur')}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-white/5 text-white/80 flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Match Recruteur & Postes
          </button>
          <button
            onClick={() => scrollToSection('parcours-cv')}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-white/5 text-white/80"
          >
            Parcours, Diplômes & Compétences
          </button>
          <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenCvModal(); }}
              className="w-full py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-white/90 font-semibold text-xs flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Consulter CV
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenContactModal(); }}
              className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <Phone className="w-4 h-4" />
              Contacter
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
