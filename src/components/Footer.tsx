import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Award, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onOpenCvModal: () => void;
  onOpenContactModal: () => void;
  onOpenAiAssistant: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCvModal,
  onOpenContactModal,
  onOpenAiAssistant,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0B] text-white/50 text-xs border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-mono font-bold text-sm shadow-md">
                TK
              </div>
              <h3 className="font-bold text-sm text-white">KONGA MASSAMBA Théophile</h3>
            </div>
            <p className="text-white/60 leading-relaxed">
              Ingénieur en Informatique & Intelligences Artificielles (BAC +5) • Université William Booth (Kinshasa).
              Spécialisé en Conception de Systèmes d'Information, Bases de données MySQL, Réseaux & Vidéosurveillance CCTV, KoboToolbox & Power BI.
            </p>
            <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Disponible immédiatement pour recrutement & missions IT</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 space-y-2 font-mono">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Accès Rapide</h4>
            <ul className="space-y-1.5 text-white/70">
              <li><button onClick={onOpenAiAssistant} className="hover:text-indigo-300 transition-colors">Assistant Recruteur IA</button></li>
              <li><button onClick={onOpenCvModal} className="hover:text-indigo-300 transition-colors">Télécharger CV Officiel</button></li>
              <li><button onClick={onOpenContactModal} className="hover:text-indigo-300 transition-colors">Planifier un Entretien</button></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="md:col-span-4 space-y-2 font-mono">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Coordonnées Directes</h4>
            <div className="space-y-1.5 text-white/70">
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-indigo-400" /> Kinshasa, Masina / Petro Congo, RDC</p>
              <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-indigo-400" /> massambatheophile01@gmail.com</p>
              <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-400" /> +243 904 099 008 / +243 820 285 929</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-white/40 font-mono">
          <p>© 2026 KONGA MASSAMBA Théophile. Tous droits réservés.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 transition-colors"
          >
            <span>Retour en haut</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
