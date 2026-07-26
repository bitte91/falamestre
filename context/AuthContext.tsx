'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Provider, ProfessionCategory, UserRole } from '@/types/database';
import { initialUser, initialProvider } from '@/lib/initialData';

interface AuthContextType {
  user: User | null;
  provider: Provider | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string, pass: string, profession: ProfessionCategory, role?: UserRole) => Promise<boolean>;
  loginDemoUser: () => void;
  logout: () => void;
  updateProviderProfile: (data: Partial<Provider>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [provider, setProvider] = useState<Provider | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load persisted auth from localStorage
    const savedUser = localStorage.getItem('falamestre_user');
    const savedProvider = localStorage.getItem('falamestre_provider');

    if (savedUser && savedProvider) {
      try {
        setUser(JSON.parse(savedUser));
        setProvider(JSON.parse(savedProvider));
      } catch {
        setUser(initialUser);
        setProvider(initialProvider);
      }
    } else {
      // Default to demo provider for instant out-of-box experience
      setUser(initialUser);
      setProvider(initialProvider);
      localStorage.setItem('falamestre_user', JSON.stringify(initialUser));
      localStorage.setItem('falamestre_provider', JSON.stringify(initialProvider));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _pass: string): Promise<boolean> => {
    setIsLoading(true);
    // Simulated login logic
    const loggedUser: User = {
      id: `usr_${Date.now()}`,
      name: email.split('@')[0].toUpperCase(),
      email,
      phone: '(11) 98888-7777',
      role: 'Prestador',
      createdAt: new Date().toISOString(),
    };

    const loggedProvider: Provider = {
      id: `prov_${Date.now()}`,
      userId: loggedUser.id,
      profession: 'Eletricista',
      city: 'São Paulo - SP',
      whatsapp: '11988887777',
    };

    setUser(loggedUser);
    setProvider(loggedProvider);
    localStorage.setItem('falamestre_user', JSON.stringify(loggedUser));
    localStorage.setItem('falamestre_provider', JSON.stringify(loggedProvider));
    setIsLoading(false);
    return true;
  };

  const register = async (
    name: string,
    email: string,
    phone: string,
    _pass: string,
    profession: ProfessionCategory,
    role: UserRole = 'Prestador'
  ): Promise<boolean> => {
    setIsLoading(true);
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      phone,
      role,
      createdAt: new Date().toISOString(),
    };

    const newProvider: Provider = {
      id: `prov_${Date.now()}`,
      userId: newUser.id,
      profession,
      city: 'São Paulo - SP',
      whatsapp: phone.replace(/\D/g, ''),
    };

    setUser(newUser);
    setProvider(newProvider);
    localStorage.setItem('falamestre_user', JSON.stringify(newUser));
    localStorage.setItem('falamestre_provider', JSON.stringify(newProvider));
    setIsLoading(false);
    return true;
  };

  const loginDemoUser = () => {
    setUser(initialUser);
    setProvider(initialProvider);
    localStorage.setItem('falamestre_user', JSON.stringify(initialUser));
    localStorage.setItem('falamestre_provider', JSON.stringify(initialProvider));
  };

  const logout = () => {
    setUser(null);
    setProvider(null);
    localStorage.removeItem('falamestre_user');
    localStorage.removeItem('falamestre_provider');
  };

  const updateProviderProfile = (data: Partial<Provider>) => {
    if (!provider) return;
    const updated = { ...provider, ...data };
    setProvider(updated);
    localStorage.setItem('falamestre_provider', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        provider,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        loginDemoUser,
        logout,
        updateProviderProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
