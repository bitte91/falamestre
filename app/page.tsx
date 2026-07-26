'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  ArrowRight,
  TrendingUp,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  PlusCircle,
  Wrench,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function DashboardPage() {
  const { user, provider } = useAuth();
  const { summary, appointments, services, updateAppointmentStatus, openModal } = useApp();

  const nextJob = summary.nextAppointment;

  // Get current hour for greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Top Greeting Banner */}
      <div className="bg-gradient-to-r from-brand-700 via-brand-600 to-blue-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-brand-600/10 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none flex items-center justify-center">
          <Wrench className="w-64 h-64 text-white -rotate-12 transform translate-x-10" />
        </div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Assistente Operacional FalaMestre</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {getGreeting()}, {user?.name || 'Mestre'} 👋
          </h1>
          <p className="text-brand-100 text-sm sm:text-base mt-1 max-w-xl font-medium">
            Você tem <strong className="text-white font-bold">{summary.todayAppointmentsCount} atendimentos</strong> hoje. Seu dia organizado em um só lugar.
          </p>
        </div>
      </div>

      {/* 2. Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Serviços Hoje */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft-sm hover:shadow-soft-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Serviços Hoje</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-brand-600 flex items-center justify-center font-bold">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{summary.todayAppointmentsCount}</p>
          <p className="text-xs font-medium text-slate-500 mt-1">Atendimentos agendados</p>
        </div>

        {/* Card 2: A Receber */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft-sm hover:shadow-soft-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">A Receber</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-600">
            R$ {summary.pendingReceivablesValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">Serviços concluídos/pendentes</p>
        </div>

        {/* Card 3: Recebido no Mês */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft-sm hover:shadow-soft-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Recebido no Mês</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-emerald-600">
            R$ {summary.monthlyRevenueValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">Faturamento em caixa</p>
        </div>

        {/* Card 4: Pendências */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft-sm hover:shadow-soft-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Orçamentos / Pendentes</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{summary.pendingServicesCount}</p>
          <p className="text-xs font-medium text-slate-500 mt-1">Aguardando aprovação/início</p>
        </div>
      </div>

      {/* 3. Highlighted Next Job Card ("Próximo Atendimento") */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-brand-200 shadow-soft-md p-6 relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-600"></span>
            </span>
            <h2 className="font-extrabold text-base sm:text-lg text-slate-900">Próximo Atendimento</h2>
          </div>
          {nextJob && <StatusBadge status={nextJob.status} />}
        </div>

        {nextJob ? (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cliente</span>
                <h3 className="text-xl font-bold text-slate-900">{nextJob.clientName}</h3>
              </div>
              <div className="flex items-center gap-2 text-brand-700 bg-brand-50 px-3.5 py-1.5 rounded-xl border border-brand-100 text-sm font-bold w-fit">
                <Clock className="w-4 h-4" />
                <span>{nextJob.time} ({nextJob.date})</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Serviço</span>
                <p className="text-sm font-bold text-slate-800">{nextJob.serviceTitle}</p>
                {nextJob.notes && (
                  <p className="text-xs text-slate-500 mt-1 italic">"{nextJob.notes}"</p>
                )}
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Local</span>
                <div className="flex items-start gap-2 text-sm font-medium text-slate-700">
                  <MapPin className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{nextJob.address}</span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons for Next Job */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100">
              {/* WhatsApp button */}
              {nextJob.clientPhone && (
                <a
                  href={`https://wa.me/55${nextJob.clientPhone.replace(/\D/g, '')}?text=Olá%20${encodeURIComponent(nextJob.clientName || '')},%20sou%20o%20${encodeURIComponent(user?.name || 'prestador')}%20do%20FalaMestre.%20Estou%20confirmando%20nosso%20atendimento.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chamar no WhatsApp</span>
                </a>
              )}

              {/* Call button */}
              {nextJob.clientPhone && (
                <a
                  href={`tel:${nextJob.clientPhone.replace(/\D/g, '')}`}
                  className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2.5 px-4 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Ligar</span>
                </a>
              )}

              {/* Status workflow toggles */}
              {nextJob.status === 'Agendado' && (
                <button
                  onClick={() => updateAppointmentStatus(nextJob.id, 'Confirmado')}
                  className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirmar</span>
                </button>
              )}

              {nextJob.status === 'Confirmado' && (
                <button
                  onClick={() => updateAppointmentStatus(nextJob.id, 'Em andamento')}
                  className="flex items-center justify-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors"
                >
                  <span>Iniciar Trabalho</span>
                </button>
              )}

              {nextJob.status === 'Em andamento' && (
                <button
                  onClick={() => updateAppointmentStatus(nextJob.id, 'Finalizado')}
                  className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Finalizar Serviço</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-slate-500 font-medium text-sm">Nenhum atendimento pendente para agora.</p>
            <button
              onClick={() => openModal('appointment')}
              className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 px-4 py-2 rounded-xl transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Agendar Novo Atendimento</span>
            </button>
          </div>
        )}
      </div>

      {/* 4. Today's Appointments List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-soft-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-extrabold text-base text-slate-900">Agenda do Dia</h2>
            <p className="text-xs text-slate-500">Compromissos marcados para a data de hoje</p>
          </div>
          <Link
            href="/agenda"
            className="flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 transition-colors"
          >
            <span>Ver Agenda Completa</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-3">
          {appointments.length > 0 ? (
            appointments.slice(0, 4).map((apt) => (
              <div
                key={apt.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-100 transition-colors gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white text-brand-600 border border-slate-200 flex flex-col items-center justify-center font-bold flex-shrink-0">
                    <span className="text-xs">{apt.time}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{apt.serviceTitle}</h4>
                    <p className="text-xs font-medium text-slate-600">Cliente: {apt.clientName}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-rose-400" />
                      <span>{apt.address}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/60">
                  <StatusBadge status={apt.status} size="sm" />

                  {apt.clientPhone && (
                    <a
                      href={`https://wa.me/55${apt.clientPhone.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors"
                      title="Enviar WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-500 text-xs py-4">Nenhum compromisso cadastrado.</p>
          )}
        </div>
      </div>
    </div>
  );
}
