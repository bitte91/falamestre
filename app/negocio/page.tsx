'use client';

import React, { useState, useEffect } from 'react';
import { Store, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function NegocioPage() {
  const { provider, updateProviderProfile } = useAuth();

  const [companyName, setCompanyName] = useState('');
  const [city, setCity] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [profession, setProfession] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (provider) {
      setCompanyName(provider.companyName || '');
      setCity(provider.city || '');
      setWhatsapp(provider.whatsapp || '');
      setProfession(provider.profession || '');
    }
  }, [provider]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    await updateProviderProfile({
      companyName,
      city,
      whatsapp,
    });

    setIsSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Store className="w-6 h-6 text-brand-600" />
            <span>Meu Negócio</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Gerencie as informações públicas do seu negócio.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-soft-sm max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Nome do Negócio ou Empresa</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Ex: João Eletricista, Construtora Silva..."
              className="w-full text-sm font-medium rounded-xl border border-slate-200 bg-slate-50 p-3 focus:bg-white focus:ring-2 focus:ring-brand-600 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Cidade e Estado de Atuação</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ex: São Paulo - SP"
              className="w-full text-sm font-medium rounded-xl border border-slate-200 bg-slate-50 p-3 focus:bg-white focus:ring-2 focus:ring-brand-600 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">WhatsApp para Contato</label>
            <input
              type="text"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Apenas números (Ex: 11999998888)"
              className="w-full text-sm font-medium rounded-xl border border-slate-200 bg-slate-50 p-3 focus:bg-white focus:ring-2 focus:ring-brand-600 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Profissão / Ramo</label>
            <input
              type="text"
              value={profession}
              disabled
              className="w-full text-sm font-medium rounded-xl border border-slate-200 bg-slate-100 p-3 text-slate-500 cursor-not-allowed"
            />
            <p className="text-[11px] text-slate-400 mt-1">A profissão principal é definida no cadastro da conta.</p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-4">
            {showSuccess && (
              <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-bold animate-in fade-in">
                <CheckCircle2 className="w-4 h-4" />
                Salvo com sucesso!
              </span>
            )}
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Salvando...' : 'Salvar Alterações'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
