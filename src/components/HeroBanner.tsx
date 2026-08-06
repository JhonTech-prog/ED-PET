import React from 'react';
import { Calendar, MessageCircle, MapPin, Clock, ShieldCheck, HeartPulse, Sparkles, Navigation, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { EdPetLogo } from './EdPetLogo';

interface HeroBannerProps {
  onStartBooking: () => void;
  onExploreServices: () => void;
  onOpenShop: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onStartBooking,
  onExploreServices,
  onOpenShop,
}) => {
  const directWhatsAppLink = getWhatsAppUrl(
    "Olá equipe do Ed Pet! Gostaria de tirar uma dúvida sobre atendimento veterinário e agendamento no Catolé."
  );

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl my-4 mx-4 sm:mx-6 shadow-xl border border-emerald-800/40">
      {/* Background Decorative Graphic Pattern */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Agendamento & Reservas 100% Automático via WhatsApp</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <EdPetLogo size={80} className="shadow-2xl shadow-teal-500/30" />
            <div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
                Ed Pet <span className="text-emerald-400">Hospital Veterinário</span> & Pet Shop
              </h1>
              <p className="text-xs text-emerald-300 font-semibold tracking-wide uppercase mt-1">
                Catolé · Campina Grande - PB
              </p>
            </div>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal max-w-2xl">
            A melhor clínica veterinária e petshop no bairro Catolé em Campina Grande - PB. Atendimento com médicos especializados em Dermatologia, Oftalmologia, Neurologia, Endocrinologia e Nefrologia, além de Banho e Tosa e Delivery de Ração.
          </p>

          {/* Quick Info Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-white">Catolé - Campina Grande</p>
                <p className="text-slate-400">Rua Maria Minervina Figueiredo, 308</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-white">Horário de Funcionamento</p>
                <p className="text-slate-400">Aberto · Fecha 19:00 (Rotas 14 min)</p>
              </div>
            </div>
          </div>

          {/* Main CTAs */}
          <div className="flex flex-wrap gap-3 pt-4">
            <button
              onClick={onStartBooking}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 flex items-center gap-2.5"
            >
              <Calendar className="w-5 h-5" />
              <span>Agendar Banho ou Consulta</span>
            </button>

            <a
              href={directWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-200 font-bold text-sm px-5 py-3.5 rounded-2xl transition flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5 text-emerald-400" />
              <span>WhatsApp (83) 98201-0112</span>
            </a>

            <button
              onClick={onOpenShop}
              className="bg-white/10 hover:bg-white/20 text-white font-medium text-sm px-4 py-3.5 rounded-2xl transition border border-white/10"
            >
              Rações & Delivery
            </button>
          </div>
        </div>

        {/* Right Column Specialty Cards Highlights */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 backdrop-blur-md space-y-3">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4" /> Especialidades Médicas Ed Pet
              </span>
              <span className="text-[11px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded-full">Catolé CG</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2 text-slate-200 font-medium">
                <span className="text-emerald-400">🩺</span> Dermatologia
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2 text-slate-200 font-medium">
                <span className="text-emerald-400">👁️</span> Oftalmologia
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2 text-slate-200 font-medium">
                <span className="text-emerald-400">🧠</span> Neurologia
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2 text-slate-200 font-medium">
                <span className="text-emerald-400">🩸</span> Endocrinologia
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2 text-slate-200 font-medium">
                <span className="text-emerald-400">🫘</span> Nefrologia
              </div>
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2 text-slate-200 font-medium">
                <span className="text-emerald-400">✂️</span> Banho e Tosa
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-700/60">
              <span className="flex items-center gap-1 text-emerald-300">
                <ShieldCheck className="w-4 h-4" /> Anestesia inalatória & Exames
              </span>
              <button
                onClick={onExploreServices}
                className="text-emerald-400 hover:text-emerald-300 font-bold underline"
              >
                Ver todas →
              </button>
            </div>
          </div>

          {/* Location Quick Link Card */}
          <div className="bg-gradient-to-r from-emerald-900/60 to-teal-900/60 p-4 rounded-2xl border border-emerald-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-extrabold text-lg">
                📍
              </div>
              <div>
                <p className="text-xs font-bold text-white">Endereço no Catolé</p>
                <p className="text-[11px] text-emerald-200">R. Maria Minervina Figueiredo, 308</p>
              </div>
            </div>

            <a
              href={COMPANY_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1 transition"
            >
              <Navigation className="w-3.5 h-3.5" />
              Rotas (14 min)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
