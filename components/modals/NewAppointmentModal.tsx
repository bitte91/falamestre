'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { X, Calendar, Clock, MapPin, User, FileText } from 'lucide-react';

export const NewAppointmentModal: React.FC = () => {
  const { activeModal, closeModal, clients, addAppointment, addClient } = useApp();

  const [clientId, setClientId] = useState('');
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [serviceTitle, setServiceTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('09:00');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isCreatingNewClient, setIsCreatingNewClient] = useState(false);

  if (activeModal.type !== 'appointment') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceTitle || !date || !time) return;

    let selectedClientId = clientId;
    let selectedClientName = '';
    let selectedClientPhone = '';

    if (isCreatingNewClient && newClientName) {
      const generatedId = `cli_${Date.now()}`;
      addClient({
        name: newClientName,
        phone: newClientPhone,
        whatsapp: newClientPhone.replace(/\D/g, ''),
        address: address || 'Endereço não informado',
        notes: 'Cadastrado no agendamento',
      });
      selectedClientId = generatedId;
      selectedClientName = newClientName;
      selectedClientPhone = newClientPhone;
    } else {
      const existing = clients.find(c => c.id === clientId);
      selectedClientName = existing?.name || newClientName || 'Cliente';
      selectedClientPhone = existing?.phone || '';
      if (!address && existing?.address) {
        setAddress(existing.address);
      }
    }

    addAppointment({
      clientId: selectedClientId,
      clientName: selectedClientName,
      clientPhone: selectedClientPhone,
      serviceTitle,
      date,
      time,
      address: address || 'Endereço a combinar',
      status: 'Agendado',
      notes,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <h2 className="font-bold text-base text-slate-900">Novo Agendamento</h2>
          </div>
          <button
            onClick={closeModal}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          
          {/* Client Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Cliente
            </label>
            {!isCreatingNewClient ? (
              <div className="space-y-2">
                <select
                  value={clientId}
                  onChange={(e) => {
                    setClientId(e.target.value);
                    const selected = clients.find(c => c.id === e.target.value);
                    if (selected && selected.address) {
                      setAddress(selected.address);
                    }
                  }}
                  className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 focus:border-brand-600 p-2.5"
                  required
                >
                  <option value="">Selecione um cliente cadastrado...</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.phone})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setIsCreatingNewClient(true)}
                  className="text-xs font-semibold text-brand-600 hover:underline"
                >
                  + Cadastrar novo cliente rápido
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Novo Cliente</span>
                  <button
                    type="button"
                    onClick={() => setIsCreatingNewClient(false)}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Voltar para lista
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Nome do cliente"
                  value={newClientName}
                  onChange={e => setNewClientName(e.target.value)}
                  className="w-full text-sm rounded-lg border-slate-200 p-2"
                  required
                />
                <input
                  type="text"
                  placeholder="Telefone / WhatsApp"
                  value={newClientPhone}
                  onChange={e => setNewClientPhone(e.target.value)}
                  className="w-full text-sm rounded-lg border-slate-200 p-2"
                />
              </div>
            )}
          </div>

          {/* Service Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Título do Serviço
            </label>
            <input
              type="text"
              placeholder="Ex: Troca de disjuntor, Pintura de sala, Manutenção..."
              value={serviceTitle}
              onChange={e => setServiceTitle(e.target.value)}
              className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
              required
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Data
              </label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Horário
              </label>
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
                required
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Endereço / Local
            </label>
            <input
              type="text"
              placeholder="Ex: Rua das Flores, 142 - Apt 54"
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Observações
            </label>
            <textarea
              placeholder="Detalhes adicionais, ferramentas necessárias..."
              rows={2}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
            />
          </div>

          {/* Footer Buttons */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-md shadow-brand-600/20 transition-all"
            >
              Confirmar Agendamento
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
