'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Wallet,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Filter,
  Trash2,
  PieChart
} from 'lucide-react';

export default function FinancePage() {
  const { transactions, summary, openModal, deleteTransaction } = useApp();
  const [filterType, setFilterType] = useState<'Todas' | 'Entrada' | 'Saída'>('Todas');

  // Calculate financial totals
  const totalEntradas = transactions
    .filter((t) => t.type === 'Entrada')
    .reduce((acc, curr) => acc + curr.value, 0);

  const totalSaidas = transactions
    .filter((t) => t.type === 'Saída')
    .reduce((acc, curr) => acc + curr.value, 0);

  const resultadoLiquido = totalEntradas - totalSaidas;

  const filteredTransactions = transactions.filter((t) => {
    if (filterType === 'Todas') return true;
    return t.type === filterType;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Wallet className="w-6 h-6 text-brand-600" />
            <span>Controle Financeiro</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Gestão simples de entradas, custos com materiais e saldo de caixa.
          </p>
        </div>

        <button
          onClick={() => openModal('transaction')}
          className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Registrar Entrada / Saída</span>
        </button>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Recebido no Mês */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Recebido (Entradas)</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-emerald-600">
            R$ {totalEntradas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">Total de pagamentos recebidos</p>
        </div>

        {/* A Receber */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">A Receber</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-600">
            R$ {summary.pendingReceivablesValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">Serviços executados pendentes</p>
        </div>

        {/* Despesas (Saídas) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Despesas / Saídas</span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-rose-600">
            R$ {totalSaidas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">Materiais, gasolina e custos</p>
        </div>

        {/* Resultado Líquido */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Resultado Líquido</span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold ${resultadoLiquido >= 0 ? 'bg-blue-50 text-brand-600' : 'bg-rose-50 text-rose-600'}`}>
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className={`text-2xl font-black ${resultadoLiquido >= 0 ? 'text-brand-600' : 'text-rose-600'}`}>
            R$ {resultadoLiquido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-medium text-slate-500 mt-1">Saldo livre em caixa</p>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-soft-sm space-y-4">
        
        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h2 className="font-extrabold text-base text-slate-900">Extrato de Movimentações</h2>

          <div className="flex items-center gap-2">
            {(['Todas', 'Entrada', 'Saída'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterType === type
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-3">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((trn) => (
              <div
                key={trn.id}
                className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-100 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold ${
                      trn.type === 'Entrada'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {trn.type === 'Entrada' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownLeft className="w-5 h-5" />}
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{trn.description}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span className="font-semibold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {trn.category}
                      </span>
                      <span>{trn.date}</span>
                      {trn.clientName && <span>• Cliente: {trn.clientName}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-base font-black ${
                      trn.type === 'Entrada' ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {trn.type === 'Entrada' ? '+' : '-'} R${' '}
                    {trn.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>

                  <button
                    onClick={() => deleteTransaction(trn.id)}
                    className="text-slate-300 hover:text-rose-600 p-1 transition-colors"
                    title="Excluir lançamento"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-500 text-xs py-8">
              Nenhuma movimentação financeira registrada para este filtro.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
