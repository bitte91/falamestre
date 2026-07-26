'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { AppointmentStatus } from '@/types/database';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Plus,
  Filter,
  CheckCircle2,
  Play,
  User,
  Trash2
} from 'lucide-react';

export default function AgendaPage() {
  const { appointments, updateAppointmentStatus, deleteAppointment, openModal } = useApp();
  const [selectedFilter, setSelectedFilter] = useState<string>('Todos');

  const filterStatuses = ['Todos', 'Agendado', 'Confirmado', 'Em andamento', 'Finalizado'];

  const filteredAppointments = appointments.filter((apt) => {
    if (selectedFilter === 'Todos') return true;
    return apt.status === selectedFilter;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Calendar className="w-6 h-6 text-brand-600" />
            <span>Agenda de Atendimentos</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Linha do tempo diária para organizar compromissos e horários de trabalho.
          </p>
        </div>

        <button
          onClick={() => openModal('appointment')}
          className="flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-brand-600/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Novo Agendamento</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline">
          Filtrar:
        </span>
        {filterStatuses.map((st) => (
          <button
            key={st}
            onClick={() => setSelectedFilter(st)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedFilter === st
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Appointments Timeline Cards */}
      <div className="space-y-4">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((apt) => (
            <div
              key={apt.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              
              {/* Left Details */}
              <div className="flex items-start gap-4">
                
                {/* Time Badge */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-brand-50 to-blue-100/80 text-brand-700 border border-brand-200/60 flex flex-col items-center justify-center flex-shrink-0 font-extrabold shadow-sm">
                  <span className="text-base leading-none">{apt.time}</span>
                  <span className="text-[10px] text-brand-600 uppercase font-bold mt-1">
                    {apt.date.split('-').slice(1).join('/')}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base text-slate-900">{apt.serviceTitle}</h3>
                    <StatusBadge status={apt.status} size="sm" />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
                    <span className="flex items-center gap-1 font-bold text-slate-800">
                      <User className="w-3.5 h-3.5 text-brand-600" />
                      {apt.clientName}
                    </span>
                    
                    <span className="flex items-center gap-1 text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      {apt.address}
                    </span>
                  </div>

                  {apt.notes && (
                    <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100 italic">
                      Obs: &quot;{apt.notes}&quot;
                    </p>
                  )}
                </div>
              </div>

              {/* Right Workflow Action Buttons */}
              <div className="flex items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 flex-wrap justify-end">
                
                {/* Status transitions */}
                {apt.status === 'Agendado' && (
                  <button
                    onClick={() => updateAppointmentStatus(apt.id, 'Confirmado')}
                    className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs px-3 py-2 rounded-xl border border-indigo-200 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Confirmar</span>
                  </button>
                )}

                {(apt.status === 'Agendado' || apt.status === 'Confirmado') && (
                  <button
                    onClick={() => updateAppointmentStatus(apt.id, 'Em andamento')}
                    className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-xs px-3 py-2 rounded-xl border border-amber-200 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Iniciar</span>
                  </button>
                )}

                {apt.status === 'Em andamento' && (
                  <button
                    onClick={() => updateAppointmentStatus(apt.id, 'Finalizado')}
                    className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-sm transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Finalizar Serviço</span>
                  </button>
                )}

                {/* WhatsApp button */}
                {apt.clientPhone && (
                  <a
                    href={`https://wa.me/55${apt.clientPhone.replace(/\D/g, '')}?text=Olá%20${encodeURIComponent(apt.clientName || '')},%20estou%20confirmando%20nosso%20horário%20para%20${apt.time}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs px-3 py-2 rounded-xl border border-emerald-200 transition-colors"
                    title="Chamar no WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </a>
                )}

                <button
                  onClick={() => deleteAppointment(apt.id)}
                  className="text-slate-300 hover:text-rose-600 p-2 transition-colors"
                  title="Excluir agendamento"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-700 font-bold text-base">Nenhum agendamento encontrado</p>
            <p className="text-slate-500 text-xs mt-1">Nenhum compromisso para o filtro selecionado.</p>
            <button
              onClick={() => openModal('appointment')}
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 px-4 py-2 rounded-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Criar Novo Agendamento</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
