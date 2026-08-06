export type ServiceCategory = 
  | 'estetica' // Banho e Tosa
  | 'especialidades' // Dermatologia, Oftalmologia, Neurologia, Endocrinologia, Nefrologia
  | 'clinica' // Consulta de rotina, Vacinas, Cirurgias, Exames
  | 'adestramento' // Adestramento
  | 'delivery'; // Delivery de Ração e Medicamentos

export type PetType = 'dog' | 'cat' | 'bird' | 'other';
export type PetSize = 'pequeno' | 'medio' | 'grande' | 'gigante';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  priceEstimate: number;
  durationMinutes?: number;
  badge?: string;
  iconName: string;
}

export interface PetProfile {
  name: string;
  type: PetType;
  breed: string;
  age: string;
  size: PetSize;
  notes?: string;
}

export interface TutorInfo {
  name: string;
  phone: string;
  address: string;
  neighborhood: string;
  city: string;
  paymentMethod: 'pix' | 'cartao_credito' | 'cartao_debito' | 'dinheiro';
}

export type AppointmentStatus = 'pendente' | 'confirmado_whatsapp' | 'em_atendimento' | 'concluido' | 'cancelado';

export interface Appointment {
  id: string;
  createdAt: string;
  serviceId: string;
  serviceTitle: string;
  serviceCategory: ServiceCategory;
  pet: PetProfile;
  tutor: TutorInfo;
  date: string;
  time: string;
  totalPrice: number;
  transportPickup: boolean;
  status: AppointmentStatus;
  notes?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'racao' | 'medicamento' | 'acessorio' | 'higiene';
  price: number;
  description: string;
  badge?: string;
  inStock: boolean;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}
