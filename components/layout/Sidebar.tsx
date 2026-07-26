'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  Calendar,
  Users,
  ClipboardList,
  Wallet,
  PlusCircle,
  LogOut,
  Wrench,
  Sparkles
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { user, provider, logout } = useAuth();
  const { openModal } = useApp();

  const navItems = [
    { name: 'Início', href: '/', icon: LayoutDashboard },
    { name: 'Agenda', href: '/agenda', icon: Calendar },
    { name: 'Clientes', href: '/clientes', icon: Users },
    { name: 'Serviços', href: '/servicos', icon: ClipboardList },
    { name: 'Financeiro', href: '/financeiro', icon: Wallet },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 min-h-screen sticky top-0 h-screen p-5 z-20">
      
      {/* Brand Header */}
      <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
          <Wrench className="w-5 h-5 stroke-[2.5]" />
        </div>
        <div>
          <h1 className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
            Fala<span className="text-brand-600">Mestre</span>
          </h1>
          <p className="text-[11px] text-slate-500 font-medium mt-1">
            Assistente do Autônomo
          </p>
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="my-5">
        <button
          onClick={() => openModal('appointment')}
          className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5 px-4 rounded-xl shadow-md shadow-brand-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Novo Atendimento</span>
        </button>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 space-y-1.5">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
          Navegação
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-brand-50 text-brand-600 shadow-sm border border-brand-100/80'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5] text-brand-600' : 'text-slate-400'}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Profile & Footer */}
      {user && (
        <div className="pt-4 border-t border-slate-100 mt-auto">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between mb-3">
            <div className="overflow-hidden pr-2">
              <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
              <p className="text-[11px] text-brand-600 font-medium truncate">
                {provider?.profession || 'Prestador'}
              </p>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100 flex-shrink-0" title="Online" />
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center gap-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sair do Aplicativo</span>
          </button>
        </div>
      )}
    </aside>
  );
};
