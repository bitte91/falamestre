'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { TransactionType, TransactionCategory } from '@/types/database';
import { X, DollarSign, ArrowUpRight, ArrowDownLeft, Calendar } from 'lucide-react';

export const NewTransactionModal: React.FC = () => {
  const { activeModal, closeModal, clients, addTransaction } = useApp();

  const [type, setType] = useState<TransactionType>('Entrada');
  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TransactionCategory>('Serviço Prestado');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [clientId, setClientId] = useState('');

  if (activeModal.type !== 'transaction') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !value) return;

    const numValue = parseFloat(value.replace(',', '.')) || 0;
    const client = clients.find(c => c.id === clientId);

    addTransaction({
      type,
      value: numValue,
      description,
      category,
      date,
      clientId: clientId || undefined,
      clientName: client?.name || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${type === 'Entrada' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
              <DollarSign className="w-4 h-4" />
            </div>
            <h2 className="font-bold text-base text-slate-900">Registrar Movimentação de Caixa</h2>
          </div>
          <button
            onClick={closeModal}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Toggle Type: Entrada vs Saída */}
          <div className="grid grid-cols-2 gap-3 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setType('Entrada');
                setCategory('Serviço Prestado');
              }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
                type === 'Entrada'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>Entrada (Recebi)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setType('Saída');
                setCategory('Materiais');
              }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
                type === 'Saída'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ArrowDownLeft className="w-4 h-4" />
              <span>Saída (Gastei)</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Valor (R$) *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-500 font-bold text-sm">R$</span>
              <input
                type="number"
                step="0.01"
                placeholder="0,00"
                value={value}
                onChange={e => setValue(e.target.value)}
                className="w-full text-base font-bold rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 pl-10 p-2.5 text-slate-900"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Descrição do Lançamento *
            </label>
            <input
              type="text"
              placeholder={type === 'Entrada' ? 'Ex: Pagamento serviço de fiação de chuveiro' : 'Ex: Compra de disjuntores e fios na loja de materiais'}
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Categoria
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as TransactionCategory)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
              >
                {type === 'Entrada' ? (
                  <>
                    <option value="Serviço Prestado">Serviço Prestado</option>
                    <option value="Outros">Outros Recebimentos</option>
                  </>
                ) : (
                  <>
                    <option value="Materiais">Materiais</option>
                    <option value="Ferramentas">Ferramentas</option>
                    <option value="Combustível/Transporte">Combustível/Transporte</option>
                    <option value="Alimentação">Alimentação</option>
                    <option value="Outros">Outros Custos</option>
                  </>
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Data do Lançamento
              </label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
                required
              />
            </div>
          </div>

          {type === 'Entrada' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Vincular ao Cliente (Opcional)
              </label>
              <select
                value={clientId}
                onChange={e => setClientId(e.target.value)}
                className="w-full text-sm rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-600 p-2.5"
              >
                <option value="">Selecione se for referente a um cliente...</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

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
              className={`px-5 py-2.5 text-xs font-semibold text-white rounded-xl shadow-md transition-all ${
                type === 'Entrada'
                  ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'
                  : 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/20'
              }`}
            >
              Salvar {type}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
