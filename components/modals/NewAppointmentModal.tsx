'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { X, Calendar, Clock, MapPin, User, FileText, PlusCircle, Search, UserPlus, Package } from 'lucide-react';
import { motion } from 'framer-motion';

export const NewAppointmentModal: React.FC = () => {
  const { activeModal, closeModal, clients, products, addAppointment, addClient } = useApp();

  const [clientId, setClientId] = useState('');
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');

  const [selectedProductId, setSelectedProductId] = useState('');
  const [serviceTitle, setServiceTitle] = useState('');

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('09:00');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isCreatingNewClient, setIsCreatingNewClient] = useState(false);

  if (activeModal.type !== 'appointment') return null;

  const handleProductSelect = (productId: string) => {
    setSelectedProductId(productId);
    const product = products.find(p => p.id === productId);
    if (product) {
      setServiceTitle(product.name);
      setNotes(`Preço base: R$ ${product.price.toFixed(2)}\n\n${product.description}`);
    } else {
      setServiceTitle('');
      setNotes('');
    }
  };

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        className="bg-saas-cards w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col"
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100 bg-saas-background">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-saas-primary/10 text-saas-primary flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-xl text-saas-primary">Criar Agendamento / Orçamento</h2>
              <p className="text-sm text-saas-text font-medium mt-1">Planeje e organize os detalhes do serviço</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="w-10 h-10 rounded-xl text-slate-400 hover:text-saas-primary hover:bg-slate-200 flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
          
          {/* Client Selection */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <label className="block text-sm font-bold text-saas-primary tracking-wide mb-3">
              Cliente do Serviço
            </label>
            {!isCreatingNewClient ? (
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
                  <select
                    value={clientId}
                    onChange={(e) => {
                      setClientId(e.target.value);
                      const selected = clients.find(c => c.id === e.target.value);
                      if (selected && selected.address) {
                        setAddress(selected.address);
                      }
                    }}
                    className="w-full text-base font-medium rounded-xl border-slate-300 bg-white focus:ring-2 focus:ring-saas-primary focus:border-saas-primary p-3.5 pl-12 appearance-none shadow-sm cursor-pointer transition-all"
                    required
                  >
                    <option value="">Buscar na sua lista de clientes...</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.name} — {c.phone}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-3">
                   <div className="flex-1 h-px bg-slate-200"></div>
                   <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">ou</span>
                   <div className="flex-1 h-px bg-slate-200"></div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCreatingNewClient(true)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-saas-primary hover:bg-slate-100 hover:border-slate-300 transition-all shadow-sm"
                >
                  <PlusCircle className="w-5 h-5 text-saas-accent" />
                  Cadastrar Novo Cliente Agora
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-saas-primary flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-saas-accent" />
                    Novo Cadastro
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsCreatingNewClient(false)}
                    className="text-xs font-bold text-slate-500 hover:text-saas-primary underline"
                  >
                    Cancelar
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Nome completo do cliente"
                    value={newClientName}
                    onChange={e => setNewClientName(e.target.value)}
                    className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-accent p-3"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Telefone / WhatsApp"
                    value={newClientPhone}
                    onChange={e => setNewClientPhone(e.target.value)}
                    className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-accent p-3"
                  />
                </div>
              </motion.div>
            )}
          </div>

          <hr className="border-slate-100" />

          {/* Catalog / Product Selection */}
          {products.length > 0 && (
            <div>
              <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
                Selecionar do Catálogo (Opcional)
              </label>
              <div className="relative">
                <Package className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                <select
                  value={selectedProductId}
                  onChange={(e) => handleProductSelect(e.target.value)}
                  className="w-full text-base font-medium rounded-xl border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-primary focus:border-saas-primary p-3.5 pl-12 appearance-none transition-all cursor-pointer"
                >
                  <option value="">Serviço personalizado...</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} - R$ {p.price.toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Service Title */}
          <div>
            <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
              Detalhes do Serviço
            </label>
            <div className="relative">
              <FileText className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Ex: Troca de disjuntor, Pintura de sala, Manutenção..."
                value={serviceTitle}
                onChange={e => setServiceTitle(e.target.value)}
                className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-primary p-3.5 pl-12 transition-all"
                required
              />
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
                Data do Agendamento
              </label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-primary p-3.5 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
                Horário Previsto
              </label>
              <div className="relative">
                <Clock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                <input
                  type="time"
                  value={time}
                  onChange={e => setTime(e.target.value)}
                  className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-primary p-3.5 pl-12 transition-all"
                  required
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
              Local do Atendimento
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Ex: Rua das Flores, 142 - Apt 54"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-primary p-3.5 pl-12 transition-all"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-bold text-saas-primary tracking-wide mb-2">
              Observações & Orçamento (Opcional)
            </label>
            <textarea
              placeholder="Detalhes adicionais, ferramentas necessárias, orçamento prévio..."
              rows={4}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full text-base rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-saas-primary p-3.5 transition-all"
            />
          </div>

          {/* Footer Buttons */}
          <div className="pt-6 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 sm:gap-4 border-t border-slate-100 mt-8">
            <button
              type="button"
              onClick={closeModal}
              className="w-full sm:w-auto px-6 py-3.5 sm:py-3 text-sm font-bold text-saas-text hover:text-saas-primary hover:bg-slate-100 rounded-xl transition-colors min-h-[48px]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-3 text-sm font-bold text-white bg-saas-primary hover:bg-slate-800 rounded-xl shadow-soft transition-all transform hover:-translate-y-0.5 min-h-[48px]"
            >
              Confirmar Agendamento
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
