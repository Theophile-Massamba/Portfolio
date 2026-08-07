import React, { useState } from 'react';
import { Project } from '../types';
import { X, Play, ShieldCheck, Database, BarChart3, Smartphone, CheckCircle2, AlertTriangle, Layers, FileText, Plus, Search, RefreshCw, Send, Lock, Video, UserCheck, BellRing } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenContact }) => {
  if (!project) return null;

  const [activeTab, setActiveTab] = useState<'simulator' | 'architecture' | 'problem-solution'>('simulator');

  // Simulator States
  // CCTV State
  const [selectedCam, setSelectedCam] = useState<number>(1);
  const [cctvAlerts, setCctvAlerts] = useState<string[]>([
    '08:42:15 - Contrôle d\'accès : Carte N°4802 validée (Porte Serveur)',
    '08:30:00 - Système NVR : Initialisation OK - 32 Caméras connectées'
  ]);

  const triggerCctvMotion = () => {
    const time = new Date().toLocaleTimeString();
    setCctvAlerts(prev => [
      `${time} - ⚠️ ALERTE DE MOUVEMENT : Zone ${selectedCam} (Caméra Cam-${selectedCam})`,
      ...prev
    ]);
  };

  const triggerAccessControl = () => {
    const time = new Date().toLocaleTimeString();
    setCctvAlerts(prev => [
      `${time} - ✅ BIOMÉTRIE RECONNUE : Théophile KONGA M. (Accès Autorisé Studio RTUS)`,
      ...prev
    ]);
  };

  // ERP State
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Rames Papier A4 80g (Carton)', category: 'Papeterie', stock: 120, unitPrice: 25, status: 'OK' },
    { id: 2, name: 'Encre Cyan Offset Quadrichromie 1L', category: 'Encre', stock: 8, unitPrice: 85, status: 'Stock Faible' },
    { id: 3, name: 'Bannières Bâche Flex 500g (Rouleau)', category: 'Support', stock: 45, unitPrice: 110, status: 'OK' },
    { id: 4, name: 'Plaques Aluminium CTP 70x100', category: 'Imprimerie', stock: 200, unitPrice: 15, status: 'OK' }
  ]);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [newStockItem, setNewStockItem] = useState({ name: '', category: 'Papeterie', stock: 10, unitPrice: 20 });

  const addStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStockItem.name) return;
    setInventory([
      ...inventory,
      {
        id: Date.now(),
        name: newStockItem.name,
        category: newStockItem.category,
        stock: Number(newStockItem.stock),
        unitPrice: Number(newStockItem.unitPrice),
        status: Number(newStockItem.stock) < 10 ? 'Stock Faible' : 'OK'
      }
    ]);
    setNewStockItem({ name: '', category: 'Papeterie', stock: 10, unitPrice: 20 });
  };

  // Analytics State
  const [selectedProvince, setSelectedProvince] = useState<'Kinshasa' | 'Kwilu' | 'Kongo Central'>('Kinshasa');
  const provinceData = {
    Kinshasa: { menages: 18450, eau: '78%', vulnerabilite: '34%', aide: '12 300 Bénéficiaires' },
    Kwilu: { menages: 14200, eau: '42%', vulnerabilite: '68%', aide: '14 100 Bénéficiaires' },
    'Kongo Central': { menages: 11350, eau: '61%', vulnerabilite: '45%', aide: '9 200 Bénéficiaires' }
  };

  // Mobile App State
  const [mobileTab, setMobileTab] = useState<'home' | 'notes' | 'schedule' | 'push'>('home');
  const [pushNotification, setPushNotification] = useState<string | null>(null);

  const sendPushAlert = () => {
    setPushNotification('🔔 URGENCE ACADÉMIQUE: Remplacement de salle pour le cours de Conception SI en Salle B-04.');
    setTimeout(() => setPushNotification(null), 6000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#0A0A0B] border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-auto text-[#EDEDED] flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="p-5 bg-black/60 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-md bg-indigo-600 text-white text-xs font-mono font-black uppercase">
              {project.badge}
            </span>
            <div>
              <h2 className="font-bold text-lg sm:text-xl text-white">{project.title}</h2>
              <p className="text-xs font-mono text-indigo-300">{project.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Sub-Header Nav Tabs */}
        <div className="bg-black/30 px-5 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTab === 'simulator'
                  ? 'bg-indigo-600 text-white shadow-md border border-indigo-500/50'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              1. Démo & Simulateur Interactif
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTab === 'architecture'
                  ? 'bg-indigo-600 text-white shadow-md border border-indigo-500/50'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              2. Architecture & Pipeline
            </button>
            <button
              onClick={() => setActiveTab('problem-solution')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTab === 'problem-solution'
                  ? 'bg-indigo-600 text-white shadow-md border border-indigo-500/50'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              3. Problème, Solution & Impacts
            </button>
          </div>

          <button
            onClick={() => { onClose(); onOpenContact(); }}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Recruter pour ce type de projet
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: SIMULATOR */}
          {activeTab === 'simulator' && (
            <div className="space-y-5">
              <div className="p-3 bg-blue-950/40 border border-blue-500/30 rounded-xl text-xs text-blue-200 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Play className="w-4 h-4 text-blue-400 animate-pulse" />
                  <strong>Simulateur Réel en Direct :</strong> Testez les fonctionnalités fonctionnelles conçues par Théophile.
                </span>
                <span className="text-[10px] bg-blue-900 px-2 py-0.5 rounded font-mono">Status: ACTIVE DEMO</span>
              </div>

              {/* SIMULATOR TYPE 1: CCTV */}
              {project.demoType === 'cctv' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950 p-5 rounded-2xl border border-slate-800">
                  
                  {/* Camera Feeds */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-white flex items-center gap-2">
                        <Video className="w-4 h-4 text-emerald-400" />
                        Moniteur CCTV NVR Hikvision (SADP & iVMS-4200)
                      </h4>
                      <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        LIVE 1080P
                      </span>
                    </div>

                    {/* Camera Display Box */}
                    <div className="relative aspect-video rounded-xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col justify-between p-4 shadow-inner">
                      <div className="flex items-center justify-between text-xs font-mono text-slate-300 z-10 bg-slate-950/80 p-2 rounded-lg backdrop-blur-sm">
                        <span>CAM-0{selectedCam}: {['Entrée Principale', 'Salle Serveur & BDD', 'Studio RTUS', 'Réception & Parking'][selectedCam - 1]}</span>
                        <span className="text-emerald-400">192.168.1.10{selectedCam} • 25 FPS</span>
                      </div>

                      {/* Mock Visual Stream Feed */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
                        <div className="w-full h-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                      </div>

                      <div className="z-10 text-center py-8">
                        <div className="inline-block p-4 rounded-full bg-slate-800/80 border border-slate-700 text-blue-400 mb-2">
                          <Video className="w-8 h-8 animate-pulse" />
                        </div>
                        <p className="text-xs text-slate-300 font-medium">Flux vidéo HD chiffré en continu sous protocole NVR</p>
                        <p className="text-[10px] text-slate-500 font-mono mt-1">SADP IP Auto-Assign • Subnet 255.255.255.0</p>
                      </div>

                      <div className="z-10 flex items-center justify-between text-[11px] text-slate-400 bg-slate-950/80 p-2 rounded-lg">
                        <span>Reconnaissance Faciale: ACTIVÉE</span>
                        <span>Stockage HDD: 4TB OK</span>
                      </div>
                    </div>

                    {/* Camera Selector Grid */}
                    <div className="grid grid-cols-4 gap-2">
                      {[1, 2, 3, 4].map(id => (
                        <button
                          key={id}
                          onClick={() => setSelectedCam(id)}
                          className={`p-2 rounded-lg text-xs font-semibold text-center transition-all ${
                            selectedCam === id
                              ? 'bg-blue-600 text-white border border-blue-400'
                              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
                          }`}
                        >
                          Cam-{id}
                        </button>
                      ))}
                    </div>

                    {/* Interactive CCTV Controls */}
                    <div className="pt-2 flex flex-wrap gap-2">
                      <button
                        onClick={triggerCctvMotion}
                        className="px-3.5 py-2 rounded-xl bg-amber-600/20 hover:bg-amber-600 border border-amber-500/40 text-amber-300 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Simuler Détection Mouvement
                      </button>

                      <button
                        onClick={triggerAccessControl}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/40 text-emerald-300 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        Test Contrôle d'Accès Biométrique
                      </button>
                    </div>

                  </div>

                  {/* Security Log Terminal */}
                  <div className="lg:col-span-5 space-y-3 bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                        <span>Journal de Sécurité Temps Réel</span>
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                      </h4>
                      <div className="space-y-2 max-h-64 overflow-y-auto font-mono text-[11px]">
                        {cctvAlerts.map((log, idx) => (
                          <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800/80 text-slate-300 leading-snug">
                            {log}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-400 space-y-1">
                      <div className="flex justify-between"><span>Passerelle IP:</span><span className="font-mono text-white">192.168.1.1</span></div>
                      <div className="flex justify-between"><span>Logiciel Admin:</span><span className="font-mono text-white">iVMS-4200 v3.8</span></div>
                    </div>
                  </div>

                </div>
              )}

              {/* SIMULATOR TYPE 2: ERP */}
              {project.demoType === 'erp' && (
                <div className="space-y-5 bg-slate-950 p-5 rounded-2xl border border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-bold text-sm text-white flex items-center gap-2">
                      <Database className="w-4 h-4 text-blue-400" />
                      SI-ERP : Gestion des Stocks, Commandes & Paie (MySQL / PHP)
                    </h4>
                    
                    <button
                      onClick={() => setShowInvoiceModal(true)}
                      className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Générer Facture Impression PDF
                    </button>
                  </div>

                  {/* Stock Table */}
                  <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-950 text-slate-400 uppercase font-bold border-b border-slate-800">
                        <tr>
                          <th className="p-3">Article / Produit</th>
                          <th className="p-3">Catégorie</th>
                          <th className="p-3">Stock En Rayon</th>
                          <th className="p-3">Prix Unitaire</th>
                          <th className="p-3">Statut SI</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-slate-300">
                        {inventory.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-800/50">
                            <td className="p-3 font-semibold text-white">{item.name}</td>
                            <td className="p-3">{item.category}</td>
                            <td className="p-3 font-mono font-bold">{item.stock} unités</td>
                            <td className="p-3 font-mono">${item.unitPrice} USD</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                item.stock < 10 ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              }`}>
                                {item.stock < 10 ? 'Alerte Stock Faible' : 'Disponible'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Add Item Quick Form */}
                  <form onSubmit={addStock} className="p-4 rounded-xl bg-slate-900 border border-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nom Article</label>
                      <input
                        type="text"
                        placeholder="Ex: Cartouche Encre Noire"
                        value={newStockItem.name}
                        onChange={(e) => setNewStockItem({ ...newStockItem, name: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Catégorie</label>
                      <select
                        value={newStockItem.category}
                        onChange={(e) => setNewStockItem({ ...newStockItem, category: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
                      >
                        <option value="Papeterie">Papeterie</option>
                        <option value="Encre">Encre</option>
                        <option value="Support">Support</option>
                        <option value="Imprimerie">Imprimerie</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Quantité Initiale</label>
                      <input
                        type="number"
                        value={newStockItem.stock}
                        onChange={(e) => setNewStockItem({ ...newStockItem, stock: Number(e.target.value) })}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Ajouter au SI
                    </button>
                  </form>

                  {/* SQL Preview Query */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 font-mono text-[11px] text-slate-400">
                    <span className="text-blue-400 font-bold">Requête MySQL de suivi :</span> <code className="text-slate-200">SELECT id_produit, nom, quantite_stock FROM stock_imprimerie WHERE quantite_stock &lt; seuil_alerte ORDER BY quantite_stock ASC;</code>
                  </div>

                  {/* Invoice Modal Preview */}
                  {showInvoiceModal && (
                    <div className="p-4 rounded-xl bg-slate-900 border border-blue-500/40 space-y-3">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                        <span className="font-bold text-xs text-white">Facture Imprimerie N° JGD-2026-089</span>
                        <button onClick={() => setShowInvoiceModal(false)} className="text-xs text-slate-400 hover:text-white">Fermer</button>
                      </div>
                      <div className="text-xs space-y-1 text-slate-300">
                        <p><strong>Client :</strong> Ministère de l'Éducation Kinshasa</p>
                        <p><strong>Commande :</strong> 500 Carnets de notes imprimés quadra</p>
                        <p><strong>Total HT :</strong> $1,250.00 USD | <strong>TVA 16% :</strong> $200.00 USD</p>
                        <p className="text-emerald-400 font-bold">Total Net à Payer : $1,450.00 USD (Statut: Payé)</p>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* SIMULATOR TYPE 3: ANALYTICS */}
              {project.demoType === 'analytics' && (
                <div className="space-y-5 bg-slate-950 p-5 rounded-2xl border border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-bold text-sm text-white flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-purple-400" />
                      Tableau de Bord Décisionnel Power BI & KoboToolbox (ONG ASOD/CONGO)
                    </h4>

                    {/* Province Selector */}
                    <div className="flex items-center gap-2">
                      {(['Kinshasa', 'Kwilu', 'Kongo Central'] as const).map(p => (
                        <button
                          key={p}
                          onClick={() => setSelectedProvince(p)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            selectedProvince === p
                              ? 'bg-purple-600 text-white'
                              : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Metrics Dashboard Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs font-semibold text-slate-400">Ménages Enquêtés</div>
                      <div className="text-2xl font-black text-purple-400 mt-1">{provinceData[selectedProvince].menages.toLocaleString()}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Collecte KoboToolbox</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs font-semibold text-slate-400">Accès Eau Potable</div>
                      <div className="text-2xl font-black text-blue-400 mt-1">{provinceData[selectedProvince].eau}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Indicateur SIG</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs font-semibold text-slate-400">Taux Vulnérabilité</div>
                      <div className="text-2xl font-black text-amber-400 mt-1">{provinceData[selectedProvince].vulnerabilite}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Priorité Humanitaire</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                      <div className="text-xs font-semibold text-slate-400">Aide Distribuée</div>
                      <div className="text-xl font-black text-emerald-400 mt-1">{provinceData[selectedProvince].aide}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Validation Bailleurs</div>
                    </div>
                  </div>

                  {/* Visual Chart Simulation Bars */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                    <div className="text-xs font-bold text-slate-300">Répartition par Besoins Prioritaires (Province : {selectedProvince})</div>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                          <span>Sécurité Alimentaire & NUTRITION</span>
                          <span className="font-bold text-white">82%</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-950 overflow-hidden">
                          <div className="h-full bg-purple-500 rounded-full" style={{ width: '82%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                          <span>Abris & Équipements de Santé</span>
                          <span className="font-bold text-white">64%</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-950 overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '64%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Kobo XLSForm Payload sample */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 font-mono text-[10px] text-slate-400">
                    <span className="text-purple-400 font-bold">XLSForm KoboToolbox :</span> type: <code>geopoint</code> | name: <code>gps_location</code> | label: <code>Position GPS du ménage</code> | calculate: <code>once(now())</code>
                  </div>
                </div>
              )}

              {/* SIMULATOR TYPE 4: MOBILE */}
              {project.demoType === 'mobile' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950 p-5 rounded-2xl border border-slate-800 items-center">
                  
                  {/* Smartphone Container */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-64 h-[450px] bg-slate-900 border-4 border-slate-800 rounded-[32px] shadow-2xl p-3 flex flex-col justify-between overflow-hidden">
                      
                      {/* Phone Speaker Notch */}
                      <div className="w-20 h-3 bg-slate-800 rounded-full mx-auto mb-2"></div>

                      {/* Push alert banner */}
                      {pushNotification && (
                        <div className="absolute top-8 left-3 right-3 p-2.5 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-xl shadow-lg z-30 animate-bounce">
                          {pushNotification}
                        </div>
                      )}

                      {/* Phone Screen Content */}
                      <div className="bg-slate-950 rounded-2xl p-3 flex-1 flex flex-col justify-between overflow-hidden text-xs text-slate-200">
                        
                        {/* Screen Header */}
                        <div className="pb-2 border-b border-slate-800 flex justify-between items-center">
                          <span className="font-bold text-blue-400 text-[11px]">SmartEdu Campus</span>
                          <span className="text-[9px] bg-blue-900/60 text-blue-300 px-1.5 py-0.5 rounded">Univ. Wm Booth</span>
                        </div>

                        {/* Screen Body View */}
                        {mobileTab === 'home' && (
                          <div className="space-y-2 py-2">
                            <p className="font-bold text-white">Bonjour, Student #4892</p>
                            <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-500/30">
                              <span className="text-[10px] text-blue-300">Prochain Cours:</span>
                              <p className="font-bold text-white text-[11px]">Conception SI & BDD</p>
                              <p className="text-[9px] text-slate-400">10h00 - Salle B-04 (Prof. Mbaya)</p>
                            </div>
                            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                              <span className="text-[10px] text-slate-400">Dernier Bulletin Publié</span>
                              <p className="font-bold text-emerald-400">Mention : Très Bien (17.2/20)</p>
                            </div>
                          </div>
                        )}

                        {mobileTab === 'notes' && (
                          <div className="space-y-1.5 py-2">
                            <span className="font-bold text-white text-[11px]">Relevé de Notes (Licence)</span>
                            <div className="p-1.5 bg-slate-900 rounded border border-slate-800 flex justify-between">
                              <span>Architecture SI</span>
                              <strong className="text-emerald-400">18.5/20</strong>
                            </div>
                            <div className="p-1.5 bg-slate-900 rounded border border-slate-800 flex justify-between">
                              <span>BDD MySQL & SQL</span>
                              <strong className="text-emerald-400">19.0/20</strong>
                            </div>
                            <div className="p-1.5 bg-slate-900 rounded border border-slate-800 flex justify-between">
                              <span>Réseaux & Security</span>
                              <strong className="text-emerald-400">17.0/20</strong>
                            </div>
                          </div>
                        )}

                        {mobileTab === 'schedule' && (
                          <div className="space-y-2 py-2 text-[10px]">
                            <span className="font-bold text-white">Planning de la Semaine</span>
                            <div className="p-2 bg-slate-900 rounded border border-slate-800 space-y-1">
                              <p className="text-blue-300">Lundi: Examen BDD MySQL</p>
                              <p className="text-indigo-300">Mercredi: TP Vidéosurveillance</p>
                              <p className="text-emerald-300">Vendredi: Soutenance Projet SI</p>
                            </div>
                          </div>
                        )}

                        {/* Phone Nav Bar */}
                        <div className="pt-2 border-t border-slate-800 grid grid-cols-3 gap-1 text-[9px] text-center font-semibold">
                          <button onClick={() => setMobileTab('home')} className={`p-1 rounded ${mobileTab === 'home' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>Accueil</button>
                          <button onClick={() => setMobileTab('notes')} className={`p-1 rounded ${mobileTab === 'notes' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>Notes</button>
                          <button onClick={() => setMobileTab('schedule')} className={`p-1 rounded ${mobileTab === 'schedule' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>Planning</button>
                        </div>

                      </div>

                    </div>
                  </div>

                  {/* Mobile App Description & Triggers */}
                  <div className="lg:col-span-7 space-y-4">
                    <h4 className="font-bold text-sm text-white">Fonctionnalités Clés Déployées sur Adalo & Backend PHP</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      L'application mobile permet aux étudiants de consulter en toute sécurité leurs résultats d'examens, télécharger les cours PDF et recevoir des notifications d'urgence directement envoyées par l'administration.
                    </p>

                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                      <div className="text-xs font-bold text-amber-300">Tester l'Envoi d'Alerte Push Campus :</div>
                      <button
                        onClick={sendPushAlert}
                        className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-all flex items-center gap-2"
                      >
                        <BellRing className="w-3.5 h-3.5" />
                        Simuler une Notification Push sur le Smartphone
                      </button>
                    </div>

                    <div className="text-[11px] text-slate-400 space-y-1">
                      <p>✅ Synchronisation MySQL en temps réel</p>
                      <p>✅ Authentification sécurisée par matricule étudiant</p>
                      <p>✅ Mode consultation hors-ligne des supports de cours</p>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 2: ARCHITECTURE */}
          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <h3 className="font-bold text-base text-white">Pipeline & Workflow d'Ingénierie</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.architectureSteps.map((step) => (
                  <div key={step.step} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                        {step.step}
                      </span>
                      <h4 className="font-bold text-sm text-white">{step.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PROBLEM & SOLUTION */}
          {activeTab === 'problem-solution' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2">
                  <h4 className="font-bold text-rose-300 text-sm flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    Problème Métier Rencontré
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{project.problem}</p>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                  <h4 className="font-bold text-emerald-300 text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Solution Conçue & Implémentée
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{project.solution}</p>
                </div>
              </div>

              {/* Metrics Breakdown */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="font-bold text-sm text-white">Résultats Métriques Mesurés</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.impactMetrics.map((m, idx) => (
                    <div key={idx} className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-center">
                      <div className="text-xl font-black text-blue-400">{m.value}</div>
                      <div className="text-xs font-bold text-white mt-1">{m.label}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{m.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Projet validé et documenté par Théophile KONGA MASSAMBA (BAC +5)</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold"
          >
            Fermer la fenêtre
          </button>
        </div>

      </div>
    </div>
  );
};
