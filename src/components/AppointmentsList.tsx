import React, { useState } from 'react';
import { Appointment, AppointmentStatus } from '../types';
import { formatAppointmentMessage, getWhatsAppUrl } from '../utils/whatsapp';
import { Calendar, Clock, Phone, MapPin, Send, CheckCircle, AlertCircle, Search, Filter, RefreshCw, UserCheck } from 'lucide-react';

interface AppointmentsListProps {
  appointments: Appointment[];
  onUpdateStatus: (id: string, newStatus: AppointmentStatus) => void;
  isAdminMode: boolean;
  onNewBookingClick: () => void;
}

export const AppointmentsList: React.FC<AppointmentsListProps> = ({
  appointments,
  onUpdateStatus,
  isAdminMode,
  onNewBookingClick,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const statusBadges: Record<AppointmentStatus, { label: string; color: string }> = {
    pendente: { label: 'Pendente Zap', color: 'bg-amber-100 text-amber-900 border-amber-300' },
    confirmado_whatsapp: { label: 'Confirmado Ed Pet', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
    em_atendimento: { label: 'Em Atendimento', color: 'bg-blue-100 text-blue-900 border-blue-300' },
    concluido: { label: 'Concluído', color: 'bg-slate-200 text-slate-800 border-slate-300' },
    cancelado: { label: 'Cancelado', color: 'bg-rose-100 text-rose-900 border-rose-300' },
  };

  const filtered = appointments.filter((app) => {
    const matchesSearch =
      app.pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.serviceTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.includes(searchTerm);

    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-black text-slate-900">
              {isAdminMode ? ' Painel de Agendamentos - Recepção Ed Pet' : ' Meus Agendamentos'}
            </h2>
            {isAdminMode && (
              <span className="bg-amber-400 text-slate-900 text-xs font-bold px-2.5 py-0.5 rounded-full">
                Modo Recepção
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {isAdminMode
              ? 'Gerenciamento de reservas e confirmações automáticas do Hospital Veterinário Ed Pet'
              : 'Histórico de consultas e agendamentos realizados para seus pets no Catolé'}
          </p>
        </div>

        <button
          onClick={onNewBookingClick}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-2xl transition shadow-md flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Novo Agendamento</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Buscar por nome do pet, tutor ou código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 bg-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-2xl border border-slate-300 text-xs font-semibold text-slate-700 bg-white"
        >
          <option value="all">Todos os Status</option>
          <option value="pendente">Pendente Zap</option>
          <option value="confirmado_whatsapp">Confirmado Ed Pet</option>
          <option value="em_atendimento">Em Atendimento</option>
          <option value="concluido">Concluído</option>
        </select>
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto text-2xl">
            🐾
          </div>
          <h3 className="text-lg font-bold text-slate-800">Nenhum agendamento encontrado</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Faça um agendamento rápido pelo nosso sistema automático e envie direto para o WhatsApp do Ed Pet.
          </p>
          <button
            onClick={onNewBookingClick}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
          >
            Fazer Agendamento Agora
          </button>
        </div>
      )}

      {/* Appointments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((app) => (
          <div
            key={app.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs hover:border-emerald-300 transition space-y-4"
          >
            {/* Card Header */}
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 block">
                  CÓDIGO: #{app.id}
                </span>
                <h3 className="text-base font-bold text-slate-900">{app.serviceTitle}</h3>
              </div>
              <span
                className={`text-[11px] font-bold px-3 py-1 rounded-full border ${statusBadges[app.status]?.color}`}
              >
                {statusBadges[app.status]?.label}
              </span>
            </div>

            {/* Card Body Info */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Pet</span>
                <p className="font-bold text-slate-900">
                  🐶 {app.pet.name} ({app.pet.breed || 'SRD'})
                </p>
                <p className="text-slate-500 text-[11px]">Porte {app.pet.size.toUpperCase()} · {app.pet.age}</p>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Data & Horário</span>
                <p className="font-bold text-emerald-800 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {app.date}
                </p>
                <p className="text-slate-600 text-[11px] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {app.time}
                </p>
              </div>
            </div>

            <div className="text-xs space-y-1 bg-slate-50 p-3 rounded-2xl">
              <p className="text-slate-700">
                <strong>Tutor:</strong> {app.tutor.name} ({app.tutor.phone})
              </p>
              <p className="text-slate-600 text-[11px]">
                <strong>Endereço:</strong> {app.tutor.address}, {app.tutor.neighborhood}
              </p>
              {app.transportPickup && (
                <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full mt-1">
                  🚗 Transporte Leva & Traz Solicitado
                </span>
              )}
            </div>

            {/* Card Footer Actions */}
            <div className="pt-2 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block">Valor Estimado</span>
                <span className="text-lg font-black text-emerald-800">
                  R$ {app.totalPrice.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={getWhatsAppUrl(formatAppointmentMessage(app))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar no Zap</span>
                </a>

                {isAdminMode && (
                  <select
                    value={app.status}
                    onChange={(e) => onUpdateStatus(app.id, e.target.value as AppointmentStatus)}
                    className="text-xs font-bold bg-slate-100 border border-slate-300 rounded-xl px-2 py-2"
                  >
                    <option value="pendente">Pendente</option>
                    <option value="confirmado_whatsapp">Confirmado</option>
                    <option value="em_atendimento">Em Atendimento</option>
                    <option value="concluido">Concluído</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
