import React, { useState } from 'react';
import { SERVICES_CATALOG, COMPANY_INFO } from '../data/servicesData';
import { Appointment, PetProfile, PetSize, PetType, ServiceItem, TutorInfo } from '../types';
import { formatAppointmentMessage, sendToWhatsAppAuto, getWhatsAppUrl } from '../utils/whatsapp';
import { Calendar, Clock, Check, Sparkles, Pet, Car, Send, Copy, AlertCircle, MapPin, User, Phone, CheckCircle2 } from 'lucide-react';

interface BookingWizardProps {
  selectedServiceId?: string;
  onAppointmentCreated: (appointment: Appointment) => void;
  onGoToAppointments: () => void;
}

export const BookingWizard: React.FC<BookingWizardProps> = ({
  selectedServiceId,
  onAppointmentCreated,
  onGoToAppointments,
}) => {
  // Wizard steps: 1: Service, 2: Pet Info, 3: Date & Time, 4: Tutor & Address, 5: Confirmation
  const [step, setStep] = useState<number>(selectedServiceId ? 2 : 1);

  // Form State
  const [selectedService, setSelectedService] = useState<ServiceItem>(() => {
    if (selectedServiceId) {
      const found = SERVICES_CATALOG.find(s => s.id === selectedServiceId);
      if (found) return found;
    }
    return SERVICES_CATALOG[0]; // Banho e Tosa Completo as default
  });

  const [pet, setPet] = useState<PetProfile>({
    name: '',
    type: 'dog',
    breed: '',
    age: '',
    size: 'pequeno',
    notes: '',
  });

  const [date, setDate] = useState<string>(() => {
    // Tomorrow as default date
    const tmr = new Date();
    tmr.setDate(tmr.getDate() + 1);
    return tmr.toISOString().split('T')[0];
  });

  const [time, setTime] = useState<string>('09:00');
  const [transportPickup, setTransportPickup] = useState<boolean>(false);

  const [tutor, setTutor] = useState<TutorInfo>({
    name: '',
    phone: '',
    address: 'Rua Maria Minervina Figueiredo, Catolé',
    neighborhood: 'Catolé',
    city: 'Campina Grande',
    paymentMethod: 'pix',
  });

  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);

  // Available Time Slots
  const availableTimes = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00'
  ];

  // Price calculations
  const calculateTotal = (): number => {
    let total = selectedService.priceEstimate;
    if (selectedService.category === 'estetica') {
      if (pet.size === 'medio') total += 15;
      if (pet.size === 'grande') total += 30;
      if (pet.size === 'gigante') total += 45;
    }
    if (transportPickup) {
      total += 15; // Transport charge inside Campina Grande
    }
    return total;
  };

  const handleFinishBooking = () => {
    if (!pet.name.trim()) {
      alert('Por favor, informe o nome do seu pet!');
      setStep(2);
      return;
    }
    if (!tutor.name.trim() || !tutor.phone.trim()) {
      alert('Por favor, informe seu nome e telefone/WhatsApp!');
      setStep(4);
      return;
    }

    const newAppointment: Appointment = {
      id: Math.floor(100000 + Math.random() * 900000).toString(),
      createdAt: new Date().toISOString(),
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      serviceCategory: selectedService.category,
      pet: { ...pet },
      tutor: { ...tutor },
      date,
      time,
      totalPrice: calculateTotal(),
      transportPickup,
      status: 'pendente',
      notes: pet.notes,
    };

    setCreatedAppointment(newAppointment);
    onAppointmentCreated(newAppointment);

    // Automatically trigger WhatsApp dispatch
    const formattedMsg = formatAppointmentMessage(newAppointment);
    sendToWhatsAppAuto(formattedMsg);

    setStep(5);
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Step Header Indicator */}
      {step < 5 && (
        <div className="mb-8 bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span>✨ Agendamento Automático Ed Pet</span>
              </h2>
              <p className="text-xs text-slate-500">
                Hospital Veterinário & Pet Shop (R. Maria Minervina Figueiredo, 308 - Catolé, CG)
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Passo {step} de 4
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden flex">
            <div
              className="bg-emerald-600 h-2.5 transition-all duration-300 rounded-full"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>

          <div className="grid grid-cols-4 gap-2 mt-4 text-center text-[11px] font-semibold text-slate-500">
            <span className={step >= 1 ? 'text-emerald-700 font-bold' : ''}>1. Serviço</span>
            <span className={step >= 2 ? 'text-emerald-700 font-bold' : ''}>2. Seu Pet</span>
            <span className={step >= 3 ? 'text-emerald-700 font-bold' : ''}>3. Data & Hora</span>
            <span className={step >= 4 ? 'text-emerald-700 font-bold' : ''}>4. Confirmar</span>
          </div>
        </div>
      )}

      {/* STEP 1: SERVICE SELECTION */}
      {step === 1 && (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Selecione o Serviço ou Especialidade</h3>
            <p className="text-xs text-slate-500">
              Escolha entre estética pet, vacinas ou consultas especializadas no Ed Pet em Campina Grande:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[480px] overflow-y-auto pr-1">
            {SERVICES_CATALOG.map((item) => {
              const isSelected = selectedService.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedService(item)}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-600/20'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <span className="font-bold text-slate-900 text-sm">{item.title}</span>
                      {item.badge && (
                        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2">{item.shortDescription}</p>
                  </div>

                  <div className="mt-4 pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-emerald-800">
                    <span>
                      {item.priceEstimate > 0
                        ? `A partir de R$ ${item.priceEstimate.toFixed(2).replace('.', ',')}`
                        : 'Sob Consulta'}
                    </span>
                    <span className="text-slate-400 font-normal">
                      {item.durationMinutes ? `~${item.durationMinutes} min` : ''}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => setStep(2)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md transition"
            >
              Continuar para Dados do Pet →
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: PET PROFILE */}
      {step === 2 && (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Dados do Pet</h3>
              <p className="text-xs text-slate-500">
                Serviço selecionado: <strong className="text-emerald-700">{selectedService.title}</strong>
              </p>
            </div>
            <button
              onClick={() => setStep(1)}
              className="text-xs text-slate-500 hover:text-slate-800 underline"
            >
              Alterar serviço
            </button>
          </div>

          <div className="space-y-4">
            {/* Pet Type Picker */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Espécie do Animal</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPet({ ...pet, type: 'dog' })}
                  className={`py-3 px-4 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    pet.type === 'dog'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  🐶 Cachorro
                </button>
                <button
                  type="button"
                  onClick={() => setPet({ ...pet, type: 'cat' })}
                  className={`py-3 px-4 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    pet.type === 'cat'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  🐱 Gato
                </button>
                <button
                  type="button"
                  onClick={() => setPet({ ...pet, type: 'other' })}
                  className={`py-3 px-4 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    pet.type === 'other'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  🦜 Outro Pet
                </button>
              </div>
            </div>

            {/* Pet Name & Breed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Pet *</label>
                <input
                  type="text"
                  placeholder="Ex: Bob, Mel, Thor..."
                  value={pet.name}
                  onChange={(e) => setPet({ ...pet, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Raça</label>
                <input
                  type="text"
                  placeholder="Ex: Shih Tzu, Poodle, Vira-lata SRD..."
                  value={pet.breed}
                  onChange={(e) => setPet({ ...pet, breed: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Size & Age */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Porte do Pet</label>
                <select
                  value={pet.size}
                  onChange={(e) => setPet({ ...pet, size: e.target.value as PetSize })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="pequeno">Pequeno (até 10kg)</option>
                  <option value="medio">Médio (10kg a 20kg)</option>
                  <option value="grande">Grande (20kg a 35kg)</option>
                  <option value="gigante">Gigante (acima de 35kg)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Idade aproximada</label>
                <input
                  type="text"
                  placeholder="Ex: 2 anos, 5 meses..."
                  value={pet.age}
                  onChange={(e) => setPet({ ...pet, age: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Notes & Allergies */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Observações / Alergias / Comportamento</label>
              <textarea
                placeholder="Ex: Bravo com secador, alérgico a perfume, problema de coluna..."
                rows={2}
                value={pet.notes}
                onChange={(e) => setPet({ ...pet, notes: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setStep(1)}
              className="text-slate-600 hover:text-slate-900 font-bold text-sm px-4 py-2 rounded-xl"
            >
              ← Voltar
            </button>
            <button
              onClick={() => {
                if (!pet.name.trim()) {
                  alert('Por favor, informe o nome do seu pet.');
                  return;
                }
                setStep(3);
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md transition"
            >
              Ir para Data & Horário →
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: DATE & TIME */}
      {step === 3 && (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-lg font-bold text-slate-900">Escolha a Data e Horário</h3>
            <p className="text-xs text-slate-500">
              Ed Pet funciona de Segunda a Sábado das 07:30 às 19:00 na R. Maria Minervina Figueiredo, 308 - Catolé
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Date Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-emerald-600" /> Data Preferencial *
              </label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-slate-50"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Atendimento por ordem de agendamento presencial ou transporte.
              </p>
            </div>

            {/* Time Slots */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-600" /> Horário Disponível *
              </label>
              <div className="grid grid-cols-3 gap-2 max-h-44 overflow-y-auto p-1 border border-slate-200 rounded-2xl">
                {availableTimes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTime(t)}
                    className={`py-2 text-xs font-bold rounded-xl border transition ${
                      time === t
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Transport Pick-up Service Toggle */}
          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-start gap-3">
            <input
              type="checkbox"
              id="transport"
              checked={transportPickup}
              onChange={(e) => setTransportPickup(e.target.checked)}
              className="mt-1 w-5 h-5 accent-emerald-600 rounded cursor-pointer"
            />
            <label htmlFor="transport" className="cursor-pointer">
              <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                <Car className="w-4 h-4 text-emerald-700" /> Solicitar Leva & Traz (Busca no Catolé e região) (+ R$ 15,00)
              </span>
              <p className="text-[11px] text-emerald-800 mt-0.5">
                Buscamos e entregamos seu pet com transporte climatizado e seguro em Campina Grande!
              </p>
            </label>
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setStep(2)}
              className="text-slate-600 hover:text-slate-900 font-bold text-sm px-4 py-2 rounded-xl"
            >
              ← Voltar
            </button>
            <button
              onClick={() => setStep(4)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md transition"
            >
              Avançar para Dados do Tutor →
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: TUTOR INFO & CONFIRMATION */}
      {step === 4 && (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-lg font-bold text-slate-900">Seus Dados & Confirmação</h3>
            <p className="text-xs text-slate-500">
              O agendamento será enviado automaticamente para o WhatsApp do Ed Pet: <strong>(83) 98201-0112</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Tutor (Cliente) *</label>
              <input
                type="text"
                placeholder="Ex: João da Silva"
                value={tutor.name}
                onChange={(e) => setTutor({ ...tutor, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp / Telefone para contato *</label>
              <input
                type="tel"
                placeholder="Ex: (83) 99999-9999"
                value={tutor.phone}
                onChange={(e) => setTutor({ ...tutor, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bairro em Campina Grande</label>
              <input
                type="text"
                placeholder="Ex: Catolé, Mirante, Centro..."
                value={tutor.neighborhood}
                onChange={(e) => setTutor({ ...tutor, neighborhood: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Endereço Completo</label>
              <input
                type="text"
                placeholder="Ex: Rua Maria Minervina Figueiredo, nº 308"
                value={tutor.address}
                onChange={(e) => setTutor({ ...tutor, address: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Forma de Pagamento Preferida</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'pix', label: '💚 Pix' },
                { id: 'cartao_credito', label: '💳 Crédito' },
                { id: 'cartao_debito', label: '💳 Débito' },
                { id: 'dinheiro', label: '💵 Dinheiro' },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setTutor({ ...tutor, paymentMethod: method.id as any })}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition ${
                    tutor.paymentMethod === method.id
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>
          </div>

          {/* Summary Box */}
          <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-3">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-xs text-slate-400 font-bold uppercase">Resumo do Agendamento</span>
              <span className="text-xs text-emerald-400 font-bold">Ed Pet Catolé</span>
            </div>

            <div className="space-y-1 text-xs text-slate-300">
              <div className="flex justify-between">
                <span>Serviço:</span>
                <strong className="text-white">{selectedService.title}</strong>
              </div>
              <div className="flex justify-between">
                <span>Pet:</span>
                <strong className="text-white">{pet.name} ({pet.breed || 'SRD'} - Porte {pet.size.toUpperCase()})</strong>
              </div>
              <div className="flex justify-between">
                <span>Data & Horário:</span>
                <strong className="text-white">{date} às {time}</strong>
              </div>
              {transportPickup && (
                <div className="flex justify-between text-emerald-300">
                  <span>Transporte Leva & Traz:</span>
                  <strong>+ R$ 15,00</strong>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm">
              <span className="font-bold text-slate-200">Valor Total Estimado:</span>
              <span className="text-xl font-black text-emerald-400">
                R$ {calculateTotal().toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setStep(3)}
              className="text-slate-600 hover:text-slate-900 font-bold text-sm px-4 py-2 rounded-xl"
            >
              ← Voltar
            </button>

            <button
              onClick={handleFinishBooking}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/30 transition transform hover:scale-[1.01] flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              <span>Agendar e Enviar para o WhatsApp</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: SUCCESS & AUTOMATIC DISPATCH COMPLETE */}
      {step === 5 && createdAppointment && (
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-emerald-200 text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
              Agendamento Registrado!
            </span>
            <h2 className="text-2xl font-black text-slate-900">
              Enviado Automaticamente para o WhatsApp!
            </h2>
            <p className="text-slate-600 text-sm max-w-lg mx-auto">
              Seu agendamento <strong>#{createdAppointment.id}</strong> para <strong>{createdAppointment.pet.name}</strong> foi enviado para o WhatsApp do Ed Pet (83) 98201-0112.
            </p>
          </div>

          {/* Action Trigger in Case Popup was Blocked */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 max-w-lg mx-auto text-left space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-700">Mensagem Formatada:</span>
              <button
                onClick={() => handleCopyText(formatAppointmentMessage(createdAppointment))}
                className="text-xs text-emerald-700 font-bold flex items-center gap-1 hover:underline"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedSuccess ? 'Copiado!' : 'Copiar Texto'}
              </button>
            </div>
            <textarea
              readOnly
              rows={6}
              value={formatAppointmentMessage(createdAppointment)}
              className="w-full text-xs font-mono bg-white p-3 rounded-xl border border-slate-200 text-slate-700"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a
              href={getWhatsAppUrl(formatAppointmentMessage(createdAppointment))}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Abrir WhatsApp Novamente</span>
            </a>

            <button
              onClick={onGoToAppointments}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3.5 rounded-2xl transition"
            >
              Ver Meus Agendamentos
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
