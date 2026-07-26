'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Client,
  Appointment,
  ServiceItem,
  Transaction,
  AppointmentStatus,
  ServiceStatus,
  DashboardSummary,
  TransactionType,
  TransactionCategory
} from '@/types/database';
import {
  initialClients,
  initialAppointments,
  initialServices,
  initialTransactions
} from '@/lib/initialData';
import { useAuth } from './AuthContext';
import confetti from 'canvas-confetti';

interface ActiveModalState {
  type: 'appointment' | 'client' | 'service' | 'transaction' | null;
  data?: any;
}

interface AppContextType {
  clients: Client[];
  appointments: Appointment[];
  services: ServiceItem[];
  transactions: Transaction[];
  summary: DashboardSummary;
  activeModal: ActiveModalState;
  openModal: (type: 'appointment' | 'client' | 'service' | 'transaction', data?: any) => void;
  closeModal: () => void;
  
  // Client actions
  addClient: (client: Omit<Client, 'id' | 'providerId' | 'createdAt'>) => void;
  updateClient: (id: string, data: Partial<Client>) => void;
  deleteClient: (id: string) => void;

  // Appointment actions
  addAppointment: (apt: Omit<Appointment, 'id' | 'providerId' | 'createdAt'>) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  deleteAppointment: (id: string) => void;

  // Service actions
  addService: (srv: Omit<ServiceItem, 'id' | 'providerId' | 'createdAt'>) => void;
  updateServiceStatus: (id: string, status: ServiceStatus) => void;
  deleteService: (id: string) => void;

  // Transaction actions
  addTransaction: (trn: Omit<Transaction, 'id' | 'providerId' | 'createdAt'>) => void;
  deleteTransaction: (id: string) => void;

  // Helpers
  triggerConfetti: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { provider } = useAuth();
  const providerId = provider?.id || 'prov_mestre_1';

  const [clients, setClients] = useState<Client[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeModal, setActiveModal] = useState<ActiveModalState>({ type: null });

  // Initialize data from LocalStorage or mock data
  useEffect(() => {
    const cData = localStorage.getItem('falamestre_clients');
    const aData = localStorage.getItem('falamestre_appointments');
    const sData = localStorage.getItem('falamestre_services');
    const tData = localStorage.getItem('falamestre_transactions');

    setClients(cData ? JSON.parse(cData) : initialClients);
    setAppointments(aData ? JSON.parse(aData) : initialAppointments);
    setServices(sData ? JSON.parse(sData) : initialServices);
    setTransactions(tData ? JSON.parse(tData) : initialTransactions);
  }, []);

  // Save changes to localStorage whenever state changes
  useEffect(() => {
    if (clients.length) localStorage.setItem('falamestre_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    if (appointments.length) localStorage.setItem('falamestre_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    if (services.length) localStorage.setItem('falamestre_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    if (transactions.length) localStorage.setItem('falamestre_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563EB', '#16A34A', '#F59E0B', '#3B82F6'],
      });
    } catch {
      // Fallback
    }
  };

  const openModal = (type: 'appointment' | 'client' | 'service' | 'transaction', data?: any) => {
    setActiveModal({ type, data });
  };

  const closeModal = () => {
    setActiveModal({ type: null });
  };

  // CLIENT CRUD
  const addClient = (data: Omit<Client, 'id' | 'providerId' | 'createdAt'>) => {
    const newClient: Client = {
      ...data,
      id: `cli_${Date.now()}`,
      providerId,
      createdAt: new Date().toISOString(),
    };
    setClients(prev => [newClient, ...prev]);
    closeModal();
  };

  const updateClient = (id: string, data: Partial<Client>) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
  };

  const deleteClient = (id: string) => {
    setClients(prev => prev.filter(c => c.id !== id));
  };

  // APPOINTMENT CRUD
  const addAppointment = (data: Omit<Appointment, 'id' | 'providerId' | 'createdAt'>) => {
    const client = clients.find(c => c.id === data.clientId);
    const newApt: Appointment = {
      ...data,
      id: `apt_${Date.now()}`,
      providerId,
      clientName: client?.name || data.clientName || 'Cliente',
      clientPhone: client?.phone || data.clientPhone || '',
      createdAt: new Date().toISOString(),
    };
    setAppointments(prev => [newApt, ...prev]);
    closeModal();
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    if (status === 'Finalizado') {
      triggerConfetti();
    }
  };

  const deleteAppointment = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  // SERVICE CRUD
  const addService = (data: Omit<ServiceItem, 'id' | 'providerId' | 'createdAt'>) => {
    const client = clients.find(c => c.id === data.clientId);
    const newSrv: ServiceItem = {
      ...data,
      id: `srv_${Date.now()}`,
      providerId,
      clientName: client?.name || data.clientName || 'Cliente',
      createdAt: new Date().toISOString(),
    };
    setServices(prev => [newSrv, ...prev]);
    closeModal();
  };

  const updateServiceStatus = (id: string, status: ServiceStatus) => {
    let serviceToUpdate: ServiceItem | undefined;
    setServices(prev => prev.map(s => {
      if (s.id === id) {
        serviceToUpdate = { ...s, status };
        return serviceToUpdate;
      }
      return s;
    }));

    if (status === 'Pago' || status === 'Concluído') {
      triggerConfetti();
    }

    // Auto-create a income transaction if marked as 'Pago'
    if (status === 'Pago' && serviceToUpdate) {
      const exists = transactions.some(t => t.serviceId === id);
      if (!exists) {
        const todayStr = new Date().toISOString().split('T')[0];
        const autoTx: Transaction = {
          id: `trn_${Date.now()}`,
          providerId,
          type: 'Entrada',
          value: serviceToUpdate.value,
          description: `Recebimento: ${serviceToUpdate.title}`,
          category: 'Serviço Prestado',
          date: todayStr,
          serviceId: id,
          clientId: serviceToUpdate.clientId,
          clientName: serviceToUpdate.clientName,
          createdAt: new Date().toISOString(),
        };
        setTransactions(prev => [autoTx, ...prev]);
      }
    }
  };

  const deleteService = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
  };

  // TRANSACTION CRUD
  const addTransaction = (data: Omit<Transaction, 'id' | 'providerId' | 'createdAt'>) => {
    const newTrn: Transaction = {
      ...data,
      id: `trn_${Date.now()}`,
      providerId,
      createdAt: new Date().toISOString(),
    };
    setTransactions(prev => [newTrn, ...prev]);
    if (data.type === 'Entrada') {
      triggerConfetti();
    }
    closeModal();
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // COMPUTED DASHBOARD METRICS
  const summary: DashboardSummary = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];

    const todayAppointments = appointments.filter(a => a.date === todayStr && a.status !== 'Cancelado');
    
    // Next appointment is the first appointment scheduled for today or upcoming with status != Finalizado/Cancelado
    const nextAppointment = appointments
      .filter(a => a.status === 'Agendado' || a.status === 'Confirmado' || a.status === 'Em andamento')
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];

    // Services pending payment (status === Concluído or Agendado or Executando with value > 0)
    const pendingReceivablesValue = services
      .filter(s => s.status !== 'Pago' && s.status !== 'Novo' && s.status !== 'Orçamento')
      .reduce((acc, curr) => acc + (curr.value || 0), 0);

    const pendingServicesCount = services.filter(s => s.status === 'Novo' || s.status === 'Orçamento' || s.status === 'Executando').length;

    // Monthly revenue
    const currentMonth = todayStr.substring(0, 7); // YYYY-MM
    const monthlyRevenueValue = transactions
      .filter(t => t.type === 'Entrada' && t.date.startsWith(currentMonth))
      .reduce((acc, curr) => acc + curr.value, 0);

    return {
      todayAppointmentsCount: todayAppointments.length,
      pendingReceivablesValue,
      pendingServicesCount,
      monthlyRevenueValue,
      nextAppointment,
    };
  }, [appointments, services, transactions]);

  return (
    <AppContext.Provider
      value={{
        clients,
        appointments,
        services,
        transactions,
        summary,
        activeModal,
        openModal,
        closeModal,
        addClient,
        updateClient,
        deleteClient,
        addAppointment,
        updateAppointmentStatus,
        deleteAppointment,
        addService,
        updateServiceStatus,
        deleteService,
        addTransaction,
        deleteTransaction,
        triggerConfetti,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
