import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Bot, Send, X, Sparkles, RefreshCw, User, CheckCircle2, MessageSquare, Phone } from 'lucide-react';

interface AiRecruiterAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContactModal: () => void;
}

export const AiRecruiterAssistant: React.FC<AiRecruiterAssistantProps> = ({
  isOpen,
  onClose,
  onOpenContactModal,
}) => {
  if (!isOpen) return null;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Bonjour ! Je suis **Théophile AI**, l'assistant virtuel interactif de KONGA MASSAMBA Théophile (Ingénieur Informatique & IA BAC+5).\n\nJe suis là pour répondre à toutes vos questions sur ses projets, sa formation, ses compétences techniques (Conception SI, BDD, Réseaux, CCTV, KoboToolbox) et ses disponibilités de recrutement. Que souhaitez-vous savoir ?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const presetQuestions = [
    "Pourquoi embaucher Théophile comme Concepteur SI ?",
    "Présente ses compétences en 30 secondes",
    "Raconte son projet en Vidéosurveillance CCTV",
    "Son expérience avec KoboToolbox & Power BI ?",
    "Que vaut sa Licence BAC+5 Université William Booth ?"
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages.map(m => ({ role: m.sender, text: m.text }))
        })
      });

      const data = await response.json();
      const replyText = data.reply || "Théophile est diplômé d'un BAC+5 en Informatique & IA à l'Université William Booth, expert en Conception SI, BDD MySQL, Réseaux CCTV et Data Analytics.";

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'assistant',
          text: "Je réponds volontiers : Théophile KONGA MASSAMBA possède une Licence (BAC+5) en Conception de Système d'Information, avec plus de 5 ans de pratique en bases de données, développement Web/Mobile et infrastructures réseaux. Vous pouvez le contacter directement par téléphone au +243 904 099 008.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-lg h-full bg-[#0A0A0B] border-l border-white/10 shadow-2xl flex flex-col text-[#EDEDED] animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-4 bg-black/60 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-white">Théophile AI Assistant</h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/30">
                  Gemini Powered
                </span>
              </div>
              <p className="text-xs text-white/50 font-mono">Assistant IA pour Recruteurs & RH</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-black/30 border-b border-white/10 overflow-x-auto flex gap-2 no-scrollbar text-xs">
          {presetQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-[11px] font-mono whitespace-nowrap transition-all shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs leading-relaxed">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-1 shadow">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] p-3.5 rounded-2xl space-y-1 ${
                  m.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-white/5 border border-white/10 text-white/90 rounded-tl-none'
                }`}
              >
                <div className="whitespace-pre-line font-normal">{m.text}</div>
                <div className="text-[10px] text-right font-mono opacity-60 pt-1">{m.timestamp}</div>
              </div>

              {m.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-indigo-700 text-white flex items-center justify-center shrink-0 mt-1 shadow">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-white/50">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <RefreshCw className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-xs italic font-mono">
                Théophile AI rédige sa réponse...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Chat Footer Input */}
        <div className="p-4 bg-black/60 border-t border-white/10 space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Posez une question sur Théophile..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-indigo-500 font-mono"
            />

            <button
              type="submit"
              disabled={loading || !inputQuery.trim()}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 transition-all shadow"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center justify-between text-[11px] text-white/50 pt-1 font-mono">
            <span>Des questions directes ?</span>
            <button
              onClick={() => { onClose(); onOpenContactModal(); }}
              className="text-indigo-300 font-bold hover:underline flex items-center gap-1"
            >
              <Phone className="w-3 h-3" />
              Prendre contact directement
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
