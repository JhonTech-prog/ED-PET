import React from 'react';
import { COMPANY_INFO } from '../data/servicesData';
import { Phone, MapPin, Clock, MessageCircle, Heart } from 'lucide-react';
import { EdPetLogo } from './EdPetLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 text-xs py-10 px-4 sm:px-6 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <EdPetLogo size={48} />
            <div>
              <span className="text-xl font-black text-white tracking-tight block">ED PET</span>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Hospital Veterinário</span>
            </div>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Hospital Veterinário, Clínica Veterinária Especializada, Pet Shop com Banho e Tosa e Delivery em Campina Grande - PB.
          </p>
        </div>

        {/* Contact details */}
        <div className="space-y-2">
          <h4 className="font-bold text-white text-sm">Ed Pet Catolé</h4>
          <p className="text-slate-400 flex items-start gap-1.5">
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>R. Maria Minervina Figueiredo, 308 - Catolé, Campina Grande - PB, 58400-000</span>
          </p>
          <p className="text-slate-400 flex items-center gap-1.5">
            <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
            <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="hover:text-emerald-300 font-bold">
              (83) 98201-0112
            </a>
          </p>
          <p className="text-slate-400 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Seg a Sáb: 07:30 às 19:00</span>
          </p>
        </div>

        {/* Specialties */}
        <div className="space-y-2">
          <h4 className="font-bold text-white text-sm">Especialidades Veterinárias</h4>
          <ul className="space-y-1 text-slate-400">
            <li>• Dermatologia Veterinária</li>
            <li>• Oftalmologia Veterinária</li>
            <li>• Neurologia & Endocrinologia</li>
            <li>• Nefrologia & Cirurgias</li>
            <li>• Banho e Tosa Higiênica</li>
          </ul>
        </div>

        {/* Direct WhatsApp Action */}
        <div className="space-y-3 bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
          <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4 text-emerald-400" /> WhatsApp Oficial
          </h4>
          <p className="text-slate-400 text-[11px]">
            Agendamentos automáticos e atendimento emergencial no número exclusivo do Ed Pet:
          </p>
          <a
            href={`https://wa.me/${COMPANY_INFO.phoneRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl transition"
          >
            Falar com a Recepção (83) 98201-0112
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-slate-500 text-[11px] gap-2">
        <p>© {new Date().getFullYear()} Ed Pet - Hospital Veterinário & Petshop. Todos os direitos reservados.</p>
        <p className="flex items-center gap-1">
          Feito com <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> para os pets de Campina Grande - PB
        </p>
      </div>
    </footer>
  );
};
