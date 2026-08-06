import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User, Phone, Calendar } from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';
import { EdPetLogo } from './EdPetLogo';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onStartBooking: () => void;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ isOpen, onClose, onStartBooking }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Olá! Sou a PetIzinha 🐾, assistente virtual do Ed Pet em Campina Grande! Posso tirar dúvidas sobre especialidades (dermatologia, oftalmologia, neurologia...), banho e tosa ou ajudar a agendar!',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          chatHistory: messages.map((m) => ({ role: m.sender === 'user' ? 'user' : 'model', parts: m.text })),
        }),
      });

      const data = await res.json();
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: data.reply || 'Desculpe, tentei buscar a resposta mas ocorreu um erro. Fale direto com nossa recepção no WhatsApp (83) 98201-0112!',
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: 'Estou com uma pequena instabilidade de conexão, mas você pode agendar pelo formulário rápido ou chamar no Zap: (83) 98201-0112 🐶',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end p-2 sm:p-4">
      <div className="bg-white w-full max-w-md h-full max-h-[640px] my-auto rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-700 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <EdPetLogo size={38} />
            <div>
              <h3 className="font-bold text-sm leading-tight">PetIzinha · Assistente Ed Pet</h3>
              <p className="text-[10px] text-emerald-200">Dúvidas veterinárias & Agendamentos</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10 text-white text-xs">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[82%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-emerald-600 text-white rounded-br-xs font-medium'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs shadow-2xs'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl border border-slate-200 text-xs text-slate-400 animate-pulse">
                PetIzinha está digitando... 🐾
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto text-[11px]">
          <button
            onClick={() => setInput('Qual valor do banho e tosa?')}
            className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 whitespace-nowrap hover:bg-emerald-50 hover:text-emerald-800"
          >
            ✂️ Valor Banho
          </button>
          <button
            onClick={() => setInput('Quais veterinários especialistas atendem?')}
            className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 whitespace-nowrap hover:bg-emerald-50 hover:text-emerald-800"
          >
            🩺 Especialidades
          </button>
          <button
            onClick={() => setInput('Onde fica o Ed Pet no Catolé?')}
            className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 whitespace-nowrap hover:bg-emerald-50 hover:text-emerald-800"
          >
            📍 Localização
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="Digite sua dúvida sobre seu pet..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl transition disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
