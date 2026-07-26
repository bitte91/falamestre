'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Wrench, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center mx-auto">
            <Wrench className="w-6 h-6 stroke-[2.5]" />
          </div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            Recuperar Senha
          </h1>
          <p className="text-xs font-semibold text-slate-500">
            Digite seu e-mail cadastrado para receber as instruções.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl space-y-2 text-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <h3 className="font-bold text-sm">Instruções enviadas!</h3>
            <p className="text-xs text-emerald-700">
              Enviamos um link de redefinição de senha para <strong>{email}</strong>. Verifique sua caixa de entrada.
            </p>
            <Link
              href="/login"
              className="inline-block mt-2 text-xs font-bold bg-emerald-600 text-white px-4 py-2 rounded-xl"
            >
              Voltar ao Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Seu E-mail Cadastrado
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="exemplo@prestador.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 pl-10 p-2.5"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-lg transition-all"
            >
              Enviar Link de Recuperação
            </button>
          </form>
        )}

        <div className="text-center pt-2">
          <Link href="/login" className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar para o Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
