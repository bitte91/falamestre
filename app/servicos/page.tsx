'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ServiceStatus } from '@/types/database';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  ClipboardList,
  Plus,
  DollarSign,
  User,
  Image as ImageIcon,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  FileText,
  Trash2
} from 'lucide-react';

export default function ServicesPage() {
  const { services, updateServiceStatus, deleteService, openModal } = useApp();
  const [selectedStatus, setSelectedStatus] = useState<string>('Todos');

  const statusPipeline: (ServiceStatus | 'Todos')[] = [
    'Todos',
    'Novo',
    'Orçamento',
    'Agendado',
    'Executando',
    'Concluído',
    'Pago',
  ];

  const filteredServices = services.filter((s) => {
    if (selectedStatus === 'Todos') return true;
    return s.status === selectedStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-brand-600" />
            <span>Ordens de Serviço & Orçamentos</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Controle os trabalhos realizados, orçamentos e fotos de cada obra.
          </p>
        </div>

        <button
          onClick={() => openModal('service')}
          className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Criar Serviço / Orçamento</span>
        </button>
      </div>

      {/* Pipeline Status Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline">
          Etapa:
        </span>
        {statusPipeline.map((st) => (
          <button
            key={st}
            onClick={() => setSelectedStatus(st)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedStatus === st
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Services List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredServices.length > 0 ? (
          filteredServices.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                
                {/* Header info */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-xs font-bold text-brand-600 flex items-center gap-1 mb-1">
                      <User className="w-3.5 h-3.5" />
                      {srv.clientName}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 leading-snug">{srv.title}</h3>
                  </div>
                  <StatusBadge status={srv.status} />
                </div>

                <p className="text-xs text-slate-600 font-medium mb-3">{srv.description}</p>

                {/* Photo Gallery preview if available */}
                {srv.photos && srv.photos.length > 0 && (
                  <div className="mb-3">
                    <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1.5 flex items-center gap-1">
                      <ImageIcon className="w-3 h-3 text-slate-400" />
                      Registro Fotográfico ({srv.photos.length})
                    </span>
                    <div className="flex gap-2 overflow-x-auto">
                      {srv.photos.map((photo, idx) => (
                        <div
                          key={idx}
                          className="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative group flex-shrink-0"
                        >
                          <img
                            src={photo}
                            alt={`Foto ${idx + 1}`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Value Card */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase">Valor Orçado</span>
                  <span className="text-lg font-black text-slate-900">
                    R$ {srv.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Status Pipeline Advancement Controls */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {srv.status === 'Novo' && (
                    <button
                      onClick={() => updateServiceStatus(srv.id, 'Orçamento')}
                      className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs rounded-xl border border-purple-200 transition-colors"
                    >
                      Gerar Orçamento
                    </button>
                  )}

                  {srv.status === 'Orçamento' && (
                    <button
                      onClick={() => updateServiceStatus(srv.id, 'Agendado')}
                      className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl border border-blue-200 transition-colors"
                    >
                      Aprovar & Agendar
                    </button>
                  )}

                  {srv.status === 'Agendado' && (
                    <button
                      onClick={() => updateServiceStatus(srv.id, 'Executando')}
                      className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-xs rounded-xl border border-amber-200 transition-colors"
                    >
                      Iniciar Execução
                    </button>
                  )}

                  {srv.status === 'Executando' && (
                    <button
                      onClick={() => updateServiceStatus(srv.id, 'Concluído')}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
                    >
                      Concluir Obra
                    </button>
                  )}

                  {srv.status === 'Concluído' && (
                    <button
                      onClick={() => updateServiceStatus(srv.id, 'Pago')}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-1"
                    >
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>Marcar como Pago</span>
                    </button>
                  )}
                </div>

                <button
                  onClick={() => deleteService(srv.id)}
                  className="text-slate-300 hover:text-rose-600 p-1 transition-colors"
                  title="Excluir serviço"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-slate-200">
            <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-700 font-bold text-base">Nenhum serviço neste status</p>
            <p className="text-slate-500 text-xs mt-1">Crie um novo orçamento ou altere o filtro acima.</p>
            <button
              onClick={() => openModal('service')}
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Criar Nova Ordem de Serviço</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
