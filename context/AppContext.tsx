'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Client,
  Appointment,
  ServiceItem,
  Transaction,
  Product,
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
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { collection, doc, getDocs, setDoc, deleteDoc, updateDoc, query, where } from 'firebase/firestore';

interface ActiveModalState {
  type: 'appointment' | 'client' | 'service' | 'transaction' | null;
  data?: any;
}

interface AppContextType {
  clients: Client[];
  appointments: Appointment[];
  services: ServiceItem[];
  transactions: Transaction[];
  products: Product[];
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

  // Product actions
  addProduct: (product: Omit<Product, 'id' | 'providerId' | 'createdAt'>) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Helpers
  triggerConfetti: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { provider, user } = useAuth();
  const providerId = provider?.id || 'prov_mestre_1';
  // Use user.id as the document owner id for firestore rules if needed, though provider.id is also fine.
  const ownerId = user?.id || 'default_user';

  const [clients, setClients] = useState<Client[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeModal, setActiveModal] = useState<ActiveModalState>({ type: null });

  // Initialize data from LocalStorage or Firestore
  useEffect(() => {
    const loadData = async () => {
      if (isFirebaseConfigured && db && user) {
        try {
          // Fetch Clients
          const qClients = query(collection(db, 'clients'), where('providerId', '==', providerId));
          const snapClients = await getDocs(qClients);
          const loadedClients = snapClients.docs.map(d => d.data() as Client);
          setClients(loadedClients);

          // Fetch Appointments
          const qAppointments = query(collection(db, 'appointments'), where('providerId', '==', providerId));
          const snapAppointments = await getDocs(qAppointments);
          const loadedAppointments = snapAppointments.docs.map(d => d.data() as Appointment);
          setAppointments(loadedAppointments);

          // Fetch Services
          const qServices = query(collection(db, 'services'), where('providerId', '==', providerId));
          const snapServices = await getDocs(qServices);
          const loadedServices = snapServices.docs.map(d => d.data() as ServiceItem);
          setServices(loadedServices);

          // Fetch Transactions
          const qTransactions = query(collection(db, 'transactions'), where('providerId', '==', providerId));
          const snapTransactions = await getDocs(qTransactions);
          const loadedTransactions = snapTransactions.docs.map(d => d.data() as Transaction);
          setTransactions(loadedTransactions);

          // Fetch Products
          const qProducts = query(collection(db, 'products'), where('providerId', '==', providerId));
          const snapProducts = await getDocs(qProducts);
          const loadedProducts = snapProducts.docs.map(d => d.data() as Product);
          setProducts(loadedProducts);

        } catch (error) {
          console.error("Error fetching data from Firestore:", error);
          loadFromLocalStorage();
        }
      } else {
        loadFromLocalStorage();
      }
    };

    loadData();
  }, [user, providerId]);

  const loadFromLocalStorage = () => {
    const cData = localStorage.getItem('falamestre_clients');
    const aData = localStorage.getItem('falamestre_appointments');
    const sData = localStorage.getItem('falamestre_services');
    const tData = localStorage.getItem('falamestre_transactions');
    const pData = localStorage.getItem('falamestre_products');

    setClients(cData ? JSON.parse(cData) : initialClients);
    setAppointments(aData ? JSON.parse(aData) : initialAppointments);
    setServices(sData ? JSON.parse(sData) : initialServices);
    setTransactions(tData ? JSON.parse(tData) : initialTransactions);
    setProducts(pData ? JSON.parse(pData) : []);
  };

  // Save changes to localStorage whenever state changes (as fallback)
  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
       if (clients.length) localStorage.setItem('falamestre_clients', JSON.stringify(clients));
    }
  }, [clients]);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      if (appointments.length) localStorage.setItem('falamestre_appointments', JSON.stringify(appointments));
    }
  }, [appointments]);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
       if (services.length) localStorage.setItem('falamestre_services', JSON.stringify(services));
    }
  }, [services]);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
       if (transactions.length) localStorage.setItem('falamestre_transactions', JSON.stringify(transactions));
    }
  }, [transactions]);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
       if (products.length) localStorage.setItem('falamestre_products', JSON.stringify(products));
    }
  }, [products]);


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
  const addClient = async (data: Omit<Client, 'id' | 'providerId' | 'createdAt'>) => {
    const newClient: Client = {
      ...data,
      id: `cli_${Date.now()}`,
      providerId,
      createdAt: new Date().toISOString(),
    };

    // Optimistic update
    setClients(prev => [newClient, ...prev]);
    closeModal();

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'clients', newClient.id), newClient);
      } catch (error) {
        console.error("Error adding client to Firestore:", error);
      }
    }
  };

  const updateClient = async (id: string, data: Partial<Client>) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'clients', id), data);
      } catch (error) {
        console.error("Error updating client in Firestore:", error);
      }
    }
  };

  const deleteClient = async (id: string) => {
    setClients(prev => prev.filter(c => c.id !== id));

    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'clients', id));
      } catch (error) {
        console.error("Error deleting client in Firestore:", error);
      }
    }
  };

  // APPOINTMENT CRUD
  const addAppointment = async (data: Omit<Appointment, 'id' | 'providerId' | 'createdAt'>) => {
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

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'appointments', newApt.id), newApt);
      } catch (error) {
        console.error("Error adding appointment to Firestore:", error);
      }
    }
  };

  const updateAppointmentStatus = async (id: string, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    if (status === 'Finalizado') {
      triggerConfetti();
    }

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'appointments', id), { status });
      } catch (error) {
        console.error("Error updating appointment in Firestore:", error);
      }
    }
  };

  const deleteAppointment = async (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));

    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'appointments', id));
      } catch (error) {
        console.error("Error deleting appointment in Firestore:", error);
      }
    }
  };

  // SERVICE CRUD
  const addService = async (data: Omit<ServiceItem, 'id' | 'providerId' | 'createdAt'>) => {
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

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'services', newSrv.id), newSrv);
      } catch (error) {
        console.error("Error adding service to Firestore:", error);
      }
    }
  };

  const updateServiceStatus = async (id: string, status: ServiceStatus) => {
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

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'services', id), { status });
      } catch (error) {
         console.error("Error updating service status in Firestore:", error);
      }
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

        if (isFirebaseConfigured && db) {
          try {
            await setDoc(doc(db, 'transactions', autoTx.id), autoTx);
          } catch (error) {
             console.error("Error adding auto transaction to Firestore:", error);
          }
        }
      }
    }
  };

  const deleteService = async (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));

    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'services', id));
      } catch (error) {
        console.error("Error deleting service in Firestore:", error);
      }
    }
  };

  // TRANSACTION CRUD
  const addTransaction = async (data: Omit<Transaction, 'id' | 'providerId' | 'createdAt'>) => {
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

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'transactions', newTrn.id), newTrn);
      } catch (error) {
        console.error("Error adding transaction to Firestore:", error);
      }
    }
  };

  const deleteTransaction = async (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));

    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'transactions', id));
      } catch (error) {
        console.error("Error deleting transaction in Firestore:", error);
      }
    }
  };

  // PRODUCT CRUD
  const addProduct = async (data: Omit<Product, 'id' | 'providerId' | 'createdAt'>) => {
    const newProd: Product = {
      ...data,
      id: `prod_${Date.now()}`,
      providerId,
      createdAt: new Date().toISOString(),
    };

    setProducts(prev => [newProd, ...prev]);
    closeModal();

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'products', newProd.id), newProd);
      } catch (error) {
        console.error("Error adding product to Firestore:", error);
      }
    }
  };

  const updateProduct = async (id: string, data: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'products', id), data);
      } catch (error) {
        console.error("Error updating product in Firestore:", error);
      }
    }
  };

  const deleteProduct = async (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));

    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'products', id));
      } catch (error) {
        console.error("Error deleting product in Firestore:", error);
      }
    }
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
        products,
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
        addProduct,
        updateProduct,
        deleteProduct,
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
