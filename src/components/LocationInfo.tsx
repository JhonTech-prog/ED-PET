import React from 'react';
import { COMPANY_INFO } from '../data/servicesData';
import { MapPin, Phone, Clock, Navigation, ShieldCheck, HeartPulse, CheckCircle } from 'lucide-react';

export const LocationInfo: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
              Localização & Contato Direto
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Ed Pet - Hospital Veterinário em Campina Grande
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              R. Maria Minervina Figueiredo, 308 - Catolé, Campina Grande - PB, 58400-000
            </p>
          </div>

          <a
            href={COMPANY_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-md transition flex items-center gap-2 shrink-0"
          >
            <Navigation className="w-4 h-4" />
            <span>Abrir no Google Maps ({COMPANY_INFO.travelTime})</span>
          </a>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Endereço Completo</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              R. Maria Minervina Figueiredo, 308 - Catolé<br />
              Campina Grande - PB, CEP: 58400-000
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Telefone / WhatsApp</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-bold text-emerald-700 hover:underline">
                (83) 98201-0112
              </a><br />
              Atendimento automático para agendamentos e urgências.
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Horário de Funcionamento</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-emerald-700">Aberto · Fecha às 19:00</strong><br />
              Segunda a Sábado: 07:30 às 19:00
            </p>
          </div>
        </div>

        {/* Highlights List */}
        <div className="bg-emerald-900 text-white p-6 rounded-2xl space-y-4">
          <h3 className="font-bold text-sm text-emerald-300 uppercase tracking-wider flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-emerald-400" />
            Especialidades Atendidas na Unidade Catolé
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
            {[
              'Dermatologia Veterinária',
              'Oftalmologia Veterinária',
              'Neurologia Veterinária',
              'Endocrinologia Veterinária',
              'Nefrologia Veterinária',
              'Banho e Tosa em Catolé',
              'Adestramento Canino',
              'Vacinas V10 & Raiva',
              'Exames e Ultrassom',
              'Cirurgia Veterinária',
              'Delivery de Ração',
              'Farmácia Veterinária',
            ].map((spec, i) => (
              <div key={i} className="flex items-center gap-2 bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-800">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
