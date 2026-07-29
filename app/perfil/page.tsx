'use client';

import React from 'react';
import { User as UserIcon, Mail, Phone, Shield, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function PerfilPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <UserIcon className="w-6 h-6 text-brand-600" />
            <span>Meu Perfil</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Seus dados de acesso e informações pessoais.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-soft-sm max-w-2xl">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-center sm:text-left flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-white/10 text-white rounded-full flex items-center justify-center border-4 border-white/20 shadow-xl">
            <span className="text-3xl font-black">{user?.name.charAt(0).toUpperCase() || 'U'}</span>
          </div>
          <div className="text-white">
            <h2 className="text-2xl font-bold">{user?.name || 'Usuário'}</h2>
            <div className="inline-flex items-center gap-1.5 bg-brand-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg mt-2">
              <Shield className="w-3.5 h-3.5" />
              <span>{user?.role || 'Prestador'}</span>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400 uppercase flex items-center gap-1.5">
                <UserIcon className="w-3.5 h-3.5" /> Nome Completo
              </span>
              <p className="font-semibold text-slate-900 text-base">{user?.name}</p>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400 uppercase flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> E-mail
              </span>
              <p className="font-semibold text-slate-900 text-base">{user?.email}</p>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400 uppercase flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> Telefone da Conta
              </span>
              <p className="font-semibold text-slate-900 text-base">{user?.phone}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
             <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl transition-colors text-sm text-center">
                Alterar Senha
             </button>
             <button
                onClick={handleLogout}
                className="flex-1 flex justify-center items-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold py-2.5 rounded-xl transition-colors text-sm"
             >
                <LogOut className="w-4 h-4" />
                Sair da Conta
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
