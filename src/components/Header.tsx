import React from 'react';
import { Phone, Calendar, ShoppingBag, Clock, MapPin, Sparkles, HeartPulse, UserCheck, CheckCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';
import { EdPetLogo } from './EdPetLogo';

interface HeaderProps {
  activeTab: 'home' | 'booking' | 'services' | 'shop' | 'my-appointments';
  setActiveTab: (tab: 'home' | 'booking' | 'services' | 'shop' | 'my-appointments') => void;
  isAdminMode: boolean;
  setIsAdminMode: (val: boolean) => void;
  onOpenAiChat: () => void;
  appointmentCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isAdminMode,
  setIsAdminMode,
  onOpenAiChat,
  appointmentCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner Bar */}
      <div className="bg-emerald-700 text-white text-xs py-1.5 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center space-x-4 overflow-x-auto whitespace-nowrap">
            <span className="flex items-center gap-1.5 bg-emerald-800/80 px-2.5 py-0.5 rounded-full text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
              Aberto Agora · Fecha às 19:00
            </span>
            <span className="hidden md:flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-200" />
              R. Maria Minervina Figueiredo, 308 - Catolé, CG
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="hover:underline flex items-center gap-1 font-semibold text-emerald-100"
            >
              <Phone className="w-3.5 h-3.5" />
              (83) 98201-0112
            </a>
            <span className="text-emerald-400">|</span>
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition ${
                isAdminMode
                  ? 'bg-amber-400 text-slate-900 font-bold'
                  : 'bg-emerald-800 text-emerald-100 hover:bg-emerald-600'
              }`}
            >
              {isAdminMode ? 'Modo Recepção (Ativo)' : 'Área da Recepção'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 text-left focus:outline-hidden group"
        >
          <EdPetLogo size={52} className="transition-transform group-hover:scale-105" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-black tracking-tight text-slate-900">ED PET</span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                Hospital
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">
              Hospital Veterinário & Pet Shop · Catolé, Campina Grande
            </p>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
              activeTab === 'home'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            Início
          </button>
          <button
            onClick={() => setActiveTab('booking')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === 'booking'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-emerald-700 hover:bg-white/50'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Agendar Agora
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === 'services'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <HeartPulse className="w-4 h-4" />
            Especialidades
          </button>
          <button
            onClick={() => setActiveTab('shop')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === 'shop'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Delivery Ração
          </button>
          <button
            onClick={() => setActiveTab('my-appointments')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 relative ${
              activeTab === 'my-appointments'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            Agendamentos
            {appointmentCount > 0 && (
              <span className="bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {appointmentCount}
              </span>
            )}
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenAiChat}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-teal-50 text-teal-800 text-xs font-semibold hover:bg-teal-100 transition border border-teal-200"
          >
            <Sparkles className="w-4 h-4 text-teal-600" />
            Assistente Pet
          </button>
          <button
            onClick={() => setActiveTab('booking')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Agendar no Zap</span>
          </button>
        </div>
      </div>

      {/* Mobile Tab Navigation bar */}
      <div className="lg:hidden flex border-t border-slate-200 bg-slate-50 overflow-x-auto text-xs font-medium">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex-1 min-w-[70px] py-2.5 text-center ${
            activeTab === 'home' ? 'bg-white text-emerald-700 font-bold border-b-2 border-emerald-600' : 'text-slate-600'
          }`}
        >
          Início
        </button>
        <button
          onClick={() => setActiveTab('booking')}
          className={`flex-1 min-w-[100px] py-2.5 text-center font-bold text-emerald-700 ${
            activeTab === 'booking' ? 'bg-emerald-100 text-emerald-900 border-b-2 border-emerald-600' : ''
          }`}
        >
          ✨ Agendar
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`flex-1 min-w-[100px] py-2.5 text-center ${
            activeTab === 'services' ? 'bg-white text-emerald-700 font-bold border-b-2 border-emerald-600' : 'text-slate-600'
          }`}
        >
          Serviços
        </button>
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex-1 min-w-[90px] py-2.5 text-center ${
            activeTab === 'shop' ? 'bg-white text-emerald-700 font-bold border-b-2 border-emerald-600' : 'text-slate-600'
          }`}
        >
          Delivery
        </button>
        <button
          onClick={() => setActiveTab('my-appointments')}
          className={`flex-1 min-w-[100px] py-2.5 text-center ${
            activeTab === 'my-appointments' ? 'bg-white text-emerald-700 font-bold border-b-2 border-emerald-600' : 'text-slate-600'
          }`}
        >
          Meus Pedidos ({appointmentCount})
        </button>
      </div>
    </header>
  );
};
