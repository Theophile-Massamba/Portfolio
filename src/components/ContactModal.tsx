import React, { useState } from 'react';
import { X, Send, Phone, Mail, MapPin, CheckCircle2, Copy, Calendar } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    recruiterName: '',
    company: '',
    email: '',
    phone: '',
    subject: 'Entretien / Offre d\'emploi',
    message: ''
  });

  const copyContact = () => {
    navigator.clipboard.writeText('massambatheophile01@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#0A0A0B] border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-auto text-[#EDEDED] flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-5 bg-black/60 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Programmer un Entretien avec Théophile</h3>
              <p className="text-xs text-white/50 font-mono">Kinshasa, RDC & Distanciel (En ligne / Remote)</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          
          {/* Quick Info Bar */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-white">
              <span className="flex items-center gap-1.5 font-bold font-mono"><Mail className="w-3.5 h-3.5 text-indigo-400" /> massambatheophile01@gmail.com</span>
              <button onClick={copyContact} className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-indigo-300 font-mono font-semibold text-[10px] transition-colors">
                {copied ? 'Copié !' : 'Copier email'}
              </button>
            </div>

            <div className="flex flex-wrap gap-4 text-white/60 font-mono pt-1">
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-400" /> +243 904 099 008</span>
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-400" /> +243 820 285 929</span>
            </div>
          </div>

          {/* Form */}
          {formSubmitted ? (
            <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-white">Demande d'Entretien Transmise !</h4>
              <p className="text-white/70 leading-relaxed">
                Merci {formData.recruiterName}. Votre message pour le poste "{formData.subject}" a été enregistré. Théophile vous répondra sous 24h par email ou téléphone.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-mono font-bold text-xs"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono font-bold text-white/50 uppercase mb-1">Votre Nom & Prénom</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Marc Lavoie"
                    value={formData.recruiterName}
                    onChange={(e) => setFormData({ ...formData, recruiterName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono font-bold text-white/50 uppercase mb-1">Entreprise / Organisation</label>
                  <input
                    type="text"
                    placeholder="Ex: Société IT / ONG"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono font-bold text-white/50 uppercase mb-1">Votre Email Professionnel</label>
                  <input
                    type="email"
                    required
                    placeholder="recrutement@societe.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono font-bold text-white/50 uppercase mb-1">Téléphone / WhatsApp</label>
                  <input
                    type="text"
                    placeholder="+243..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono font-bold text-white/50 uppercase mb-1">Objet de la Demande</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0B] border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                >
                  <option value="Entretien / Offre d'emploi">Offre d'Emploi (Ingénieur SI / Web / Réseaux)</option>
                  <option value="Mission de Conseil / Audit SI">Mission de Conseil / Audit SI & CCTV</option>
                  <option value="Projet Data Analytics ONG">Projet Data KoboToolbox / Power BI</option>
                  <option value="Autre Demande">Autre Demande</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono font-bold text-white/50 uppercase mb-1">Message & Propositions de Créneaux</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Bonjour Théophile, nous souhaitons planifier un entretien pour le poste de..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold font-mono text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Confirmer l'Envoi de la Demande d'Entretien</span>
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
