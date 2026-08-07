import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { EDUCATION_LIST, EXPERIENCE_LIST, SKILL_CATEGORIES } from '../data/resumeData';

interface PrintableCvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrintableCvModal: React.FC<PrintableCvModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]">
        
        {/* Modal Toolbar (Non-printable) */}
        <div className="p-4 bg-[#0A0A0B] text-white border-b border-white/10 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2 text-sm font-bold font-mono">
            <span>Aperçu CV - KONGA MASSAMBA Théophile</span>
            <span className="px-2 py-0.5 rounded bg-indigo-600 text-white text-xs">BAC +5</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs font-mono flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
            >
              <Printer className="w-4 h-4" />
              Imprimer / Enregistrer PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Content Body */}
        <div className="p-8 sm:p-10 overflow-y-auto space-y-6 text-slate-800 text-xs font-sans print:p-0 print:text-black print:overflow-visible">
          
          {/* Header CV */}
          <div className="border-b-2 border-slate-900 pb-6 flex flex-wrap justify-between items-start gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase">
                KONGA MASSAMBA Théophile
              </h1>
              <p className="text-sm font-bold text-blue-800 uppercase tracking-wide">
                Ingénieur en Informatique & Intelligences Artificielles (BAC +5)
              </p>
              <p className="text-xs text-slate-600 font-medium">
                Option : Conception de Système d'Information • Université William Booth
              </p>
            </div>

            <div className="text-xs space-y-1 text-slate-700">
              <div className="flex items-center gap-1.5 font-medium"><MapPin className="w-3.5 h-3.5 text-blue-700" /> Kinshasa, RDC</div>
              <div className="flex items-center gap-1.5 font-medium"><Mail className="w-3.5 h-3.5 text-blue-700" /> massambatheophile01@gmail.com</div>
              <div className="flex items-center gap-1.5 font-bold"><Phone className="w-3.5 h-3.5 text-blue-700" /> +243 904 099 008 / +243 820 285 929</div>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="space-y-1.5">
            <h2 className="font-bold text-sm text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-1">
              Profil Professionnel
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Titulaire d'une Licence (BAC +5) en Informatique, Option Conception de Système d'Information. Solide maîtrise du développement Web/Mobile, modélisation de bases de données, administration réseaux, vidéosurveillance CCTV, collecte terrain (KoboToolbox) et analyse décisionnelle (Power BI). Polyvalent, rigoureux et autonome.
            </p>
          </div>

          {/* Core Projects Highlight */}
          <div className="space-y-2">
            <h2 className="font-bold text-sm text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-1">
              4 Projets Majeurs
            </h2>
            <div className="grid grid-cols-2 gap-3 text-slate-800">
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-0.5">
                <p className="font-bold text-slate-900">1. SafeVision AI (CCTV & Security SI)</p>
                <p className="text-[11px] text-slate-600">32 Caméras IP, NVR/DVR, SADP, iVMS-4200 & Contrôle d'accès biométrique.</p>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-0.5">
                <p className="font-bold text-slate-900">2. Enterprise SI-ERP (Gestion & BDD)</p>
                <p className="text-[11px] text-slate-600">Modélisation MERISE, MySQL, gestion de stock, ventes, paie et facturation.</p>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-0.5">
                <p className="font-bold text-slate-900">3. KoboData Analytics (ONG ASOD/CONGO)</p>
                <p className="text-[11px] text-slate-600">Enquêtes KoboToolbox, pipelines Power Query et dashboards Power BI.</p>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-0.5">
                <p className="font-bold text-slate-900">4. SmartEdu Mobile (Campus Portal)</p>
                <p className="text-[11px] text-slate-600">App Mobile Adalo + PHP API pour bulletins, cours et notifications push.</p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="font-bold text-sm text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-1">
              Formation & Diplômes
            </h2>
            <div className="space-y-2">
              {EDUCATION_LIST.map((e, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900">{e.degree}</span> – <span className="font-semibold text-blue-900">{e.option}</span>
                    <p className="text-slate-600">{e.institution}</p>
                  </div>
                  <span className="font-bold text-slate-700 text-[11px] shrink-0">{e.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experiences */}
          <div className="space-y-2">
            <h2 className="font-bold text-sm text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-1">
              Expériences Professionnelles
            </h2>
            <div className="space-y-3">
              {EXPERIENCE_LIST.map((exp, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{exp.role} — <span className="text-blue-900">{exp.company}</span></span>
                    <span className="text-slate-600 text-[11px]">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-slate-700 pl-1">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Summary */}
          <div className="space-y-2">
            <h2 className="font-bold text-sm text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-1">
              Compétences Techniques Clés
            </h2>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div><strong>Bases de Données & SI:</strong> MySQL, MERISE, UML, SQL Queries</div>
              <div><strong>Développement Web & Mobile:</strong> PHP, HTML5/CSS3, Adalo, WordPress</div>
              <div><strong>Réseaux & Sécurité:</strong> CCTV, NVR/DVR, SADP, iVMS-4200, Contrôle d'accès</div>
              <div><strong>Data & Intelligence Artificielle:</strong> KoboToolbox, Power BI, ChatGPT, Gemini</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
