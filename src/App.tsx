import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { BookingWizard } from './components/BookingWizard';
import { ServicesGrid } from './components/ServicesGrid';
import { DeliveryShop } from './components/DeliveryShop';
import { AppointmentsList } from './components/AppointmentsList';
import { LocationInfo } from './components/LocationInfo';
import { AiAssistant } from './components/AiAssistant';
import { Footer } from './components/Footer';
import { Appointment, AppointmentStatus } from './types';
import { SERVICES_CATALOG } from './data/servicesData';
import { Calendar, HeartPulse, ShoppingBag, MapPin, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'booking' | 'services' | 'shop' | 'my-appointments'>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [isAiChatOpen, setIsAiChatOpen] = useState<boolean>(false);

  // Initialize appointments from localStorage or initial demo data
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem('edpet_appointments');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    // Default sample appointment for immediate visualization
    return [
      {
        id: '894210',
        createdAt: new Date().toISOString(),
        serviceId: 'banho-tosa-completo',
        serviceTitle: 'Banho e Tosa Completo',
        serviceCategory: 'estetica',
        pet: {
          name: 'Thor',
          type: 'dog',
          breed: 'Golden Retriever',
          age: '3 anos',
          size: 'grande',
          notes: 'Amo banho morno',
        },
        tutor: {
          name: 'Mariana Silva',
          phone: '(83) 99887-6655',
          address: 'Rua Maria Minervina Figueiredo, 308',
          neighborhood: 'Catolé',
          city: 'Campina Grande',
          paymentMethod: 'pix',
        },
        date: new Date().toISOString().split('T')[0],
        time: '10:00',
        totalPrice: 95.0,
        transportPickup: fontPickup(),
        status: 'confirmado_whatsapp',
      },
    ];
  });

  function fontPickup() { return false; }

  useEffect(() => {
    try {
      localStorage.setItem('edpet_appointments', JSON.stringify(appointments));
    } catch (e) {
      console.error(e);
    }
  }, [appointments]);

  const handleAddAppointment = (newApp: Appointment) => {
    setAppointments((prev) => [newApp, ...prev]);
  };

  const handleUpdateStatus = (id: string, newStatus: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

  const handleSelectServiceAndBook = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setActiveTab('booking');
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 font-sans flex flex-col antialiased">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab !== 'booking') setSelectedServiceId(undefined);
          setActiveTab(tab);
        }}
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
        onOpenAiChat={() => setIsAiChatOpen(true)}
        appointmentCount={appointments.length}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <HeroBanner
              onStartBooking={() => {
                setSelectedServiceId(undefined);
                setActiveTab('booking');
              }}
              onExploreServices={() => setActiveTab('services')}
              onOpenShop={() => setActiveTab('shop')}
            />

            {/* Quick Agendamento Teaser Banner */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-lg">
                <div className="space-y-2 max-w-2xl">
                  <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Agendamento 100% Automático
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black">
                    Agende consultas e banho e tosa em segundos!
                  </h3>
                  <p className="text-emerald-100 text-xs sm:text-sm">
                    Preencha os dados do seu pet e o sistema envia o comprovante de reserva formatado diretamente para o WhatsApp da nossa equipe no Catolé: (83) 98201-0112.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSelectedServiceId(undefined);
                    setActiveTab('booking');
                  }}
                  className="bg-slate-950 hover:bg-slate-900 text-emerald-300 font-black px-6 py-4 rounded-2xl shadow-xl flex items-center gap-2 shrink-0 transition"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Iniciar Agendamento</span>
                </button>
              </div>
            </div>

            {/* Featured Services */}
            <ServicesGrid onSelectService={handleSelectServiceAndBook} />

            {/* Location & Map Section */}
            <LocationInfo />
          </div>
        )}

        {activeTab === 'booking' && (
          <BookingWizard
            selectedServiceId={selectedServiceId}
            onAppointmentCreated={handleAddAppointment}
            onGoToAppointments={() => setActiveTab('my-appointments')}
          />
        )}

        {activeTab === 'services' && (
          <ServicesGrid onSelectService={handleSelectServiceAndBook} />
        )}

        {activeTab === 'shop' && <DeliveryShop />}

        {activeTab === 'my-appointments' && (
          <AppointmentsList
            appointments={appointments}
            onUpdateStatus={handleUpdateStatus}
            isAdminMode={isAdminMode}
            onNewBookingClick={() => {
              setSelectedServiceId(undefined);
              setActiveTab('booking');
            }}
          />
        )}
      </main>

      {/* Gemini AI Assistant Drawer */}
      <AiAssistant
        isOpen={isAiChatOpen}
        onClose={() => setIsAiChatOpen(false)}
        onStartBooking={() => {
          setIsAiChatOpen(false);
          setActiveTab('booking');
        }}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
