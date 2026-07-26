'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Wrench, User as UserIcon, Bell, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const { user, provider, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo & Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <Wrench className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-slate-900">
                Fala<span className="text-brand-600">Mestre</span>
              </span>
              <span className="bg-brand-50 text-brand-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-brand-200 uppercase">
                MVP
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
              Você trabalha. O FalaMestre organiza.
            </p>
          </div>
        </Link>

        {/* User Info & Quick Actions */}
        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-semibold text-slate-900">{user.name}</span>
              <span className="text-[11px] font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-100">
                {provider?.profession || 'Prestador Autônomo'}
              </span>
            </div>

            <div className="relative group">
              <button
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold border border-slate-200 transition-colors"
                title="Sua conta"
              >
                {user.name ? user.name.charAt(0).toUpperCase() : <UserIcon className="w-4 h-4" />}
              </button>

              {/* Profile dropdown menu */}
              <div className="absolute right-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-slate-100 py-2 hidden group-hover:block z-50">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-900">{user.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                  <span className="inline-block mt-1 text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-medium">
                    {provider?.profession || 'Prestador'} • {provider?.city || 'Brasil'}
                  </span>
                </div>
                <div className="px-2 py-1">
                  <button
                    onClick={logout}
                    className="w-full text-left text-xs font-medium text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-lg transition-colors"
                  >
                    Sair da conta
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="text-xs font-semibold text-slate-700 hover:text-brand-600 px-3 py-1.5 rounded-lg transition-colors"
            >
              Entrar
            </Link>
            <Link
              href="/cadastro"
              className="text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 px-3.5 py-1.5 rounded-lg shadow-sm transition-colors"
            >
              Criar Conta
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
