'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Plus, Calendar, UserPlus, FileText, DollarSign, X } from 'lucide-react';

export const FAB: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { openModal } = useApp();

  const handleAction = (type: 'appointment' | 'client' | 'service' | 'transaction') => {
    setIsOpen(false);
    openModal(type);
  };

  return (
    <div className="fixed bottom-20 md:bottom-8 right-5 z-40 flex flex-col items-end">
      
      {/* Quick Action Options Menu */}
      {isOpen && (
        <div className="flex flex-col items-end gap-2 mb-3 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <button
            onClick={() => handleAction('appointment')}
            className="flex items-center gap-2.5 bg-white text-slate-800 font-semibold text-xs px-4 py-2.5 rounded-full shadow-lg border border-slate-200 hover:bg-brand-50 hover:text-brand-600 transition-all hover:scale-105"
          >
            <span>Novo Agendamento</span>
            <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center">
              <Calendar className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            onClick={() => handleAction('service')}
            className="flex items-center gap-2.5 bg-white text-slate-800 font-semibold text-xs px-4 py-2.5 rounded-full shadow-lg border border-slate-200 hover:bg-emerald-50 hover:text-emerald-600 transition-all hover:scale-105"
          >
            <span>Nova Ordem de Serviço</span>
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <FileText className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            onClick={() => handleAction('client')}
            className="flex items-center gap-2.5 bg-white text-slate-800 font-semibold text-xs px-4 py-2.5 rounded-full shadow-lg border border-slate-200 hover:bg-purple-50 hover:text-purple-600 transition-all hover:scale-105"
          >
            <span>Cadastrar Cliente</span>
            <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
              <UserPlus className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            onClick={() => handleAction('transaction')}
            className="flex items-center gap-2.5 bg-white text-slate-800 font-semibold text-xs px-4 py-2.5 rounded-full shadow-lg border border-slate-200 hover:bg-amber-50 hover:text-amber-600 transition-all hover:scale-105"
          >
            <span>Registrar Pagamento / Caixa</span>
            <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
              <DollarSign className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      )}

      {/* Main Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-floating transition-all duration-300 ${
          isOpen
            ? 'bg-slate-900 rotate-45 scale-105'
            : 'bg-brand-600 hover:bg-brand-700 hover:scale-110 active:scale-95'
        }`}
        aria-label="Ações Rápidas"
      >
        <Plus className="w-7 h-7 stroke-[3]" />
      </button>
    </div>
  );
};
