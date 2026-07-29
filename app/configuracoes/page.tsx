'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Bell, Shield, Smartphone, Globe, Save, CheckCircle2 } from 'lucide-react';

export default function ConfiguracoesPage() {
  const [notifications, setNotifications] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [publicProfile, setPublicProfile] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load fake preferences on mount
  useEffect(() => {
    const saved = localStorage.getItem('falamestre_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setNotifications(parsed.notifications ?? true);
        setSmsAlerts(parsed.smsAlerts ?? false);
        setPublicProfile(parsed.publicProfile ?? true);
        setDarkMode(parsed.darkMode ?? false);
      } catch (e) {
        // use defaults
      }
    }
  }, []);

  const handleSave = () => {
    setIsSaving(true);

    // Simulate API call
    setTimeout(() => {
      const prefs = { notifications, smsAlerts, publicProfile, darkMode };
      localStorage.setItem('falamestre_settings', JSON.stringify(prefs));

      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 600);
  };

  const Toggle = ({ label, description, checked, onChange, icon: Icon }: any) => (
    <div className="flex items-start justify-between gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-sm">{label}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2 ${checked ? 'bg-brand-600' : 'bg-slate-200'}`}
      >
        <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-brand-600" />
            <span>Configurações</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Gerencie as preferências da sua conta e aplicativo.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-sm max-w-2xl overflow-hidden">

        {/* Settings Sections */}
        <div className="divide-y divide-slate-100">

          <div className="p-2 sm:p-4">
            <h2 className="px-4 pt-2 pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Comunicações</h2>
            <Toggle
              label="Notificações Push"
              description="Receba alertas sobre novos agendamentos e mensagens."
              checked={notifications}
              onChange={setNotifications}
              icon={Bell}
            />
            <Toggle
              label="Alertas via SMS"
              description="Receba mensagens SMS importantes de clientes."
              checked={smsAlerts}
              onChange={setSmsAlerts}
              icon={Smartphone}
            />
          </div>

          <div className="p-2 sm:p-4">
            <h2 className="px-4 pt-4 pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Privacidade & Perfil</h2>
            <Toggle
              label="Perfil Público"
              description="Permitir que novos clientes encontrem seu perfil nas buscas."
              checked={publicProfile}
              onChange={setPublicProfile}
              icon={Globe}
            />
            <Toggle
              label="Modo Escuro (Em breve)"
              description="Ative o tema escuro para economizar bateria."
              checked={darkMode}
              onChange={setDarkMode}
              icon={Shield}
            />
          </div>

        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 p-6 border-t border-slate-100 flex items-center justify-end gap-4">
          {showSuccess && (
            <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-bold animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              Preferências salvas
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 bg-slate-900 hover:bg-black text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Salvando...' : 'Salvar Preferências'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
