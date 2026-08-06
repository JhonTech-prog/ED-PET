import React, { useState } from 'react';
import { SERVICES_CATALOG } from '../data/servicesData';
import { ServiceCategory, ServiceItem } from '../types';
import { Stethoscope, Scissors, Syringe, Brain, Eye, Activity, HeartPulse, Sparkles, Dog, Truck, CheckCircle2, ArrowRight } from 'lucide-react';

interface ServicesGridProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');

  const categories = [
    { id: 'all', label: 'Todos os Serviços' },
    { id: 'especialidades', label: '🩺 Especialidades Médicas' },
    { id: 'estetica', label: '✂️ Banho e Tosa Catolé' },
    { id: 'clinica', label: '💉 Consultas & Vacinas' },
    { id: 'adestramento', label: '🐶 Adestramento' },
    { id: 'delivery', label: '🚚 Delivery Ração & Remédios' },
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES_CATALOG
    : SERVICES_CATALOG.filter(s => s.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Title & Introduction */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
          Hospital Veterinário & Petshop Ed Pet
        </span>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Nossas Especialidades & Serviços em Campina Grande
        </h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Oferecemos medicina veterinária especializada, centro cirúrgico completo, exames, estética pet de excelência e delivery no bairro Catolé.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition ${
              activeCategory === cat.id
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-emerald-300 shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between group"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xl group-hover:scale-110 transition">
                  {service.category === 'especialidades' ? '🩺' :
                   service.category === 'estetica' ? '✂️' :
                   service.category === 'adestramento' ? '🐶' :
                   service.category === 'delivery' ? '📦' : '🏥'}
                </div>
                {service.badge && (
                  <span className="bg-emerald-100 text-emerald-800 text-[11px] font-extrabold px-2.5 py-1 rounded-full border border-emerald-200">
                    {service.badge}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Estimativa de Valor</span>
                <span className="text-base font-black text-emerald-800">
                  {service.priceEstimate > 0
                    ? `R$ ${service.priceEstimate.toFixed(2).replace('.', ',')}`
                    : 'Sob Consulta'}
                </span>
              </div>

              <button
                onClick={() => onSelectService(service.id)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-xs"
              >
                <span>Agendar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
