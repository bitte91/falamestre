import React from 'react';
import { AppointmentStatus, ServiceStatus } from '@/types/database';
import { Clock, CheckCircle2, AlertCircle, DollarSign, Play, Sparkles } from 'lucide-react';

interface StatusBadgeProps {
  status: AppointmentStatus | ServiceStatus | string;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  let bg = 'bg-slate-100 text-slate-700 border-slate-200';
  let Icon = Clock;

  switch (status) {
    case 'Agendado':
      bg = 'bg-blue-50 text-blue-700 border-blue-200';
      Icon = Clock;
      break;
    case 'Confirmado':
      bg = 'bg-indigo-50 text-indigo-700 border-indigo-200';
      Icon = CheckCircle2;
      break;
    case 'Em andamento':
    case 'Executando':
      bg = 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse';
      Icon = Play;
      break;
    case 'Finalizado':
    case 'Concluído':
      bg = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      Icon = CheckCircle2;
      break;
    case 'Pago':
      bg = 'bg-emerald-600 text-white font-semibold shadow-sm border-emerald-600';
      Icon = DollarSign;
      break;
    case 'Novo':
      bg = 'bg-cyan-50 text-cyan-700 border-cyan-200';
      Icon = Sparkles;
      break;
    case 'Orçamento':
      bg = 'bg-purple-50 text-purple-700 border-purple-200';
      Icon = AlertCircle;
      break;
    case 'Cancelado':
      bg = 'bg-rose-50 text-rose-700 border-rose-200';
      Icon = AlertCircle;
      break;
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs font-medium',
    md: 'px-2.5 py-1 text-xs font-semibold',
    lg: 'px-3 py-1.5 text-sm font-semibold',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ${bg} ${sizeClasses[size]}`}>
      <Icon className="w-3.5 h-3.5" />
      {status}
    </span>
  );
};
