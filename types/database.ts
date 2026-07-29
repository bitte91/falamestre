export type UserRole = 'Prestador' | 'Administrador';

export type ProfessionCategory =
  | 'Pedreiro'
  | 'Eletricista'
  | 'Encanador'
  | 'Pintor'
  | 'Técnico'
  | 'Instalador'
  | 'Outro Prestador';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: string;
}

export interface Provider {
  id: string;
  userId: string;
  profession: ProfessionCategory;
  city: string;
  whatsapp: string;
  companyName?: string;
}

export interface Client {
  id: string;
  providerId: string;
  name: string;
  phone: string;
  whatsapp: string;
  address: string;
  notes?: string;
  createdAt: string;
}

export type AppointmentStatus = 'Agendado' | 'Confirmado' | 'Em andamento' | 'Finalizado' | 'Cancelado';

export interface Appointment {
  id: string;
  providerId: string;
  clientId: string;
  clientName?: string;
  clientPhone?: string;
  serviceTitle: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  address: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export type ServiceStatus = 'Novo' | 'Orçamento' | 'Agendado' | 'Executando' | 'Concluído' | 'Pago';

export interface ServiceItem {
  id: string;
  providerId: string;
  clientId: string;
  clientName?: string;
  title: string;
  description: string;
  value: number;
  status: ServiceStatus;
  photos: string[]; // Base64 or Image URLs
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

export type TransactionType = 'Entrada' | 'Saída';
export type TransactionCategory = 'Serviço Prestado' | 'Materiais' | 'Ferramentas' | 'Combustível/Transporte' | 'Alimentação' | 'Outros';

export interface Transaction {
  id: string;
  providerId: string;
  type: TransactionType;
  value: number;
  description: string;
  category: TransactionCategory;
  date: string; // YYYY-MM-DD
  serviceId?: string;
  clientId?: string;
  clientName?: string;
  createdAt: string;
}

export interface DashboardSummary {
  todayAppointmentsCount: number;
  pendingReceivablesValue: number;
  pendingServicesCount: number;
  monthlyRevenueValue: number;
  nextAppointment?: Appointment;
}

export interface Product {
  id: string;
  providerId: string;
  name: string;
  price: number;
  description: string;
  createdAt: string;
}
