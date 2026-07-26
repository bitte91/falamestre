'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Wrench, Mail, Lock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login, loginDemoUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    await login(email, password);
    router.push('/');
  };

  const handleDemoLogin = () => {
    loginDemoUser();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-blue-500 flex items-center justify-center text-white mx-auto shadow-lg shadow-brand-600/30">
            <Wrench className="w-7 h-7 stroke-[2.5]" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Fala<span className="text-brand-600">Mestre</span>
          </h1>
          <p className="text-xs font-semibold text-slate-500">
            Você trabalha. O FalaMestre organiza.
          </p>
        </div>

        {/* 1-Click Demo Login Banner */}
        <div className="bg-brand-50 p-4 rounded-2xl border border-brand-200/70 text-left space-y-2">
          <div className="flex items-center gap-2 text-brand-700 font-extrabold text-xs">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span>Demonstração Rápida</span>
          </div>
          <p className="text-xs text-slate-600">
            Acesse instantaneamente o perfil de exemplo de <strong>João Silva (Eletricista)</strong> com agenda e clientes preenchidos.
          </p>
          <button
            onClick={handleDemoLogin}
            type="button"
            className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md shadow-brand-600/20 transition-all hover:scale-[1.01]"
          >
            <span>Entrar com 1 Clique (Demonstração)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink mx-4 text-[11px] font-bold text-slate-400 uppercase">ou acesse com seu e-mail</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              E-mail Profissional
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="email"
                placeholder="seu.nome@prestador.com.br"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 pl-10 p-2.5"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Senha
              </label>
              <Link href="/recuperar-senha" className="text-[11px] font-semibold text-brand-600 hover:underline">
                Esqueceu a senha?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 pl-10 p-2.5"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-lg transition-all"
          >
            Entrar na Minha Conta
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-slate-500 font-medium">
            Ainda não tem conta?{' '}
            <Link href="/cadastro" className="font-bold text-brand-600 hover:underline">
              Cadastre-se grátis
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
