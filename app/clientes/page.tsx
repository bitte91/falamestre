'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Client } from '@/types/database';
import {
  Users,
  Search,
  Plus,
  Phone,
  MessageCircle,
  MapPin,
  FileText,
  Calendar,
  DollarSign,
  ChevronRight,
  UserCheck,
  Trash2,
  Edit2
} from 'lucide-react';

export default function ClientsPage() {
  const { clients, services, appointments, openModal, deleteClient } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // Filter clients by search
  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm) ||
      c.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate client metrics
  const getClientMetrics = (clientId: string) => {
    const clientServices = services.filter((s) => s.clientId === clientId);
    const clientAppointments = appointments.filter((a) => a.clientId === clientId);
    const totalSpent = clientServices
      .filter((s) => s.status === 'Pago' || s.status === 'Concluído')
      .reduce((acc, curr) => acc + (curr.value || 0), 0);

    return {
      servicesCount: clientServices.length,
      appointmentsCount: clientAppointments.length,
      totalSpent,
      history: clientServices,
    };
  };

  return (
    <div className="space-y-6">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-brand-600" />
            <span>Gestão de Clientes</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Organize contatos, endereços e histórico de trabalhos de cada cliente.
          </p>
        </div>

        <button
          onClick={() => openModal('client')}
          className="flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-brand-600/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Cadastrar Cliente</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Pesquisar cliente por nome, telefone ou endereço..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-sm font-medium rounded-xl border border-slate-200 bg-white pl-11 pr-4 py-2.5 shadow-soft-sm focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
        />
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredClients.length > 0 ? (
          filteredClients.map((client) => {
            const metrics = getClientMetrics(client.id);

            return (
              <div
                key={client.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-100 to-indigo-100 text-brand-700 flex items-center justify-center font-black text-base border border-brand-200/50">
                        {client.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-slate-900 leading-tight">
                          {client.name}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">{client.phone}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteClient(client.id)}
                      className="text-slate-300 hover:text-rose-600 p-1 transition-colors"
                      title="Excluir cliente"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Address & Notes */}
                  <div className="space-y-2 text-xs font-medium text-slate-600 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{client.address}</span>
                    </div>

                    {client.notes && (
                      <p className="text-[11px] text-slate-500 italic border-t border-slate-200/60 pt-1.5 mt-1.5">
                        &quot;{client.notes}&quot;
                      </p>
                    )}
                  </div>

                  {/* Quick Metrics */}
                  <div className="grid grid-cols-2 gap-2 text-center mb-4">
                    <div className="bg-slate-50 p-2 rounded-lg">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Serviços</span>
                      <span className="text-sm font-extrabold text-slate-800">{metrics.servicesCount}</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-lg">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Investido</span>
                      <span className="text-sm font-extrabold text-emerald-600">
                        R$ {metrics.totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                  {/* WhatsApp button */}
                  {client.whatsapp && (
                    <a
                      href={`https://wa.me/${client.whatsapp}?text=Olá%20${encodeURIComponent(client.name)},%20tudo%20bem?`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3 rounded-xl shadow-sm transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  )}

                  {/* Call button */}
                  <a
                    href={`tel:${client.phone.replace(/\D/g, '')}`}
                    className="flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2 px-3 rounded-xl transition-colors"
                    title="Ligar para cliente"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>

                  {/* Detail History button */}
                  <button
                    onClick={() => setSelectedClient(client)}
                    className="flex items-center justify-center gap-1 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs py-2 px-3 rounded-xl border border-brand-200/60 transition-colors"
                  >
                    <span>Histórico</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-slate-200">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-700 font-bold text-base">Nenhum cliente encontrado</p>
            <p className="text-slate-500 text-xs mt-1">Tente ajustar a busca ou cadastre um novo cliente.</p>
            <button
              onClick={() => openModal('client')}
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 px-4 py-2 rounded-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Cadastrar Primeiro Cliente</span>
            </button>
          </div>
        )}
      </div>

      {/* Client Detail History Drawer/Modal */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[85vh]">
            
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-400">Perfil do Cliente</span>
                <h2 className="text-xl font-bold">{selectedClient.name}</h2>
                <p className="text-xs text-slate-300 mt-0.5">{selectedClient.phone} • {selectedClient.address}</p>
              </div>
              <button
                onClick={() => setSelectedClient(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <h3 className="font-bold text-sm text-slate-900 border-b border-slate-100 pb-2">
                Histórico de Trabalhos Realizados
              </h3>

              {getClientMetrics(selectedClient.id).history.length > 0 ? (
                getClientMetrics(selectedClient.id).history.map((srv) => (
                  <div key={srv.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-slate-900">{srv.title}</h4>
                      <span className="text-xs font-black text-emerald-600">
                        R$ {srv.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{srv.description}</p>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-200/50">
                      <span>Status: {srv.status}</span>
                      <span>Criado em: {srv.createdAt.split('T')[0]}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 py-4 text-center">Nenhum serviço registrado para este cliente ainda.</p>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedClient(null)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-800 rounded-xl"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
