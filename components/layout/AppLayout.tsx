'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { FAB } from './FAB';
import { NewAppointmentModal } from '../modals/NewAppointmentModal';
import { NewClientModal } from '../modals/NewClientModal';
import { NewServiceModal } from '../modals/NewServiceModal';
import { NewTransactionModal } from '../modals/NewTransactionModal';

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const { user, isLoading } = useAuth();

  const isAuthPage = pathname === '/login' || pathname === '/cadastro' || pathname === '/recuperar-senha';

  if (isAuthPage) {
    return <main className="min-h-screen bg-slate-900">{children}</main>;
  }

  const isLandingPage = pathname === '/' && !user;

  if (isLandingPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-bgMain flex text-slate-900 font-sans antialiased">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-8">
        <Header />
        
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Floating Action Button */}
      {user && <FAB />}

      {/* Global Modals */}
      <NewAppointmentModal />
      <NewClientModal />
      <NewServiceModal />
      <NewTransactionModal />
    </div>
  );
};
