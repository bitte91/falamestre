'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import { MetricCard } from './MetricCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Eye, UserPlus, Star, Edit, PlusCircle, RefreshCw, Clock, MapPin, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';

export const DashboardHome: React.FC = () => {
  const { user, provider } = useAuth();
  const { summary, appointments, updateAppointmentStatus, openModal } = useApp();

  const nextJob = summary.nextAppointment;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-saas-primary">
            Bom dia, empreendedor 👋
          </h1>
          <p className="text-saas-text mt-1">
            Aqui está o resumo do seu negócio hoje.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          <button className="whitespace-nowrap flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-saas-primary px-4 py-2 rounded-xl transition-colors">
            <Edit className="w-4 h-4" />
            Editar perfil
          </button>
          <button className="whitespace-nowrap flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-saas-primary px-4 py-2 rounded-xl transition-colors">
            <PlusCircle className="w-4 h-4" />
            Adicionar produto
          </button>
          <button className="whitespace-nowrap flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-saas-primary px-4 py-2 rounded-xl transition-colors">
            <RefreshCw className="w-4 h-4" />
            Atualizar informações
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Visualizações do Perfil"
          value="128"
          icon={Eye}
          trend="+12% essa semana"
          trendUp={true}
        />
        <MetricCard
          title="Novos Contatos"
          value="24"
          icon={UserPlus}
          trend="+5 hoje"
          trendUp={true}
        />
        <MetricCard
          title="Avaliação Média"
          value="4.8"
          icon={Star}
          trend="Baseado em 42 avaliações"
          trendUp={true}
        />
      </div>

      {/* Next Appointment Card (Reused from existing logic) */}
      <div className="bg-saas-cards rounded-3xl border border-slate-200 shadow-soft p-6 relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <h2 className="font-extrabold text-lg text-saas-primary">Próximo Atendimento</h2>
          </div>
          {nextJob && <StatusBadge status={nextJob.status} />}
        </div>

        {nextJob ? (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cliente</span>
                <h3 className="text-xl font-bold text-saas-primary">{nextJob.clientName}</h3>
              </div>
              <div className="flex items-center gap-2 text-saas-primary bg-saas-background px-3.5 py-1.5 rounded-xl border border-slate-100 text-sm font-bold w-fit">
                <Clock className="w-4 h-4" />
                <span>{nextJob.time} ({nextJob.date})</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-saas-background p-3.5 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Serviço</span>
                <p className="text-sm font-bold text-saas-primary">{nextJob.serviceTitle}</p>
              </div>

              <div className="bg-saas-background p-3.5 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Local</span>
                <div className="flex items-start gap-2 text-sm font-medium text-saas-primary">
                  <MapPin className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{nextJob.address}</span>
                </div>
              </div>
            </div>

            {/* Action buttons simplified */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100">
              {nextJob.clientPhone && (
                <a
                  href={`https://wa.me/55${nextJob.clientPhone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-[#25D366] hover:bg-green-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              )}
              {nextJob.status === 'Agendado' && (
                <button
                  onClick={() => updateAppointmentStatus(nextJob.id, 'Confirmado')}
                  className="flex-1 min-w-[140px] flex items-center justify-center gap-1.5 bg-saas-primary hover:bg-slate-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirmar</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-saas-text font-medium text-sm">Nenhum atendimento pendente.</p>
          </div>
        )}
      </div>
    </div>
  );
};
