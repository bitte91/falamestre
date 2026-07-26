'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ServiceStatus } from '@/types/database';
import { X, FileText, Camera, DollarSign, Tag } from 'lucide-react';

export const NewServiceModal: React.FC = () => {
  const { activeModal, closeModal, clients, addService } = useApp();

  const [clientId, setClientId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<ServiceStatus>('Novo');
  const [photoUrl, setPhotoUrl] = useState('');

  if (activeModal.type !== 'service') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !clientId) return;

    const numValue = parseFloat(value.replace(',', '.')) || 0;
    const client = clients.find(c => c.id === clientId);

    addService({
      clientId,
      clientName: client?.name || 'Cliente',
      title,
      description,
      value: numValue,
      status,
      photos: photoUrl ? [photoUrl] : [],
      startDate: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <h2 className="font-bold text-base text-slate-900">Nova Ordem de Serviço / Orçamento</h2>
          </div>
          <button
            onClick={closeModal}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Cliente *
            </label>
            <select
              value={clientId}
              onChange={e => setClientId(e.target.value)}
              className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-600 p-2.5"
              required
            >
              <option value="">Selecione o cliente contratante...</option>
              {clients.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Descrição Curta do Serviço *
            </label>
            <input
              type="text"
              placeholder="Ex: Reforma elétrica de cozinha e instalação de spots"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-600 p-2.5"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Valor Total (R$)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 text-xs font-bold">R$</span>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0,00"
                  value={value}
                  onChange={e => setValue(e.target.value)}
                  className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-600 pl-9 p-2.5"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Status Inicial
              </label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as ServiceStatus)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-600 p-2.5 font-semibold"
              >
                <option value="Novo">Novo</option>
                <option value="Orçamento">Orçamento</option>
                <option value="Agendado">Agendado</option>
                <option value="Executando">Executando</option>
                <option value="Concluído">Concluído</option>
                <option value="Pago">Pago</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Detalhes e Escopo do Trabalho
            </label>
            <textarea
              placeholder="Descreva o que será feito, materiais incluídos ou pendentes..."
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-600 p-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Foto / Imagem do Trabalho (URL ou Exemplo)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Link da imagem ou exemplo"
                value={photoUrl}
                onChange={e => setPhotoUrl(e.target.value)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-600 p-2.5"
              />
              <button
                type="button"
                onClick={() => setPhotoUrl('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80')}
                className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 rounded-xl whitespace-nowrap"
              >
                Foto Demo
              </button>
            </div>
          </div>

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
              className="px-5 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/20 transition-all"
            >
              Criar Serviço
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
