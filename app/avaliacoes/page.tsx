'use client';

import React from 'react';
import { Star, MessageCircle, Quote } from 'lucide-react';

const MOCK_REVIEWS = [
  {
    id: '1',
    clientName: 'Maria Silva',
    rating: 5,
    date: '24 Out 2023',
    comment: 'Serviço excelente! Chegou no horário e resolveu o problema do encanamento rapidamente. Muito educado.',
    service: 'Reparo de Infiltração'
  },
  {
    id: '2',
    clientName: 'Carlos Santos',
    rating: 4,
    date: '15 Out 2023',
    comment: 'Bom trabalho na pintura da sala. Só atrasou um pouquinho no primeiro dia, mas o resultado ficou ótimo.',
    service: 'Pintura Residencial'
  },
  {
    id: '3',
    clientName: 'Fernanda Lima',
    rating: 5,
    date: '02 Out 2023',
    comment: 'Instalação do ar condicionado perfeita. Deixou tudo limpo e funcionando perfeitamente. Recomendo!',
    service: 'Instalação de Ar Condicionado'
  }
];

export default function AvaliacoesPage() {
  const averageRating = (MOCK_REVIEWS.reduce((acc, curr) => acc + curr.rating, 0) / MOCK_REVIEWS.length).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Star className="w-6 h-6 text-brand-600" />
            <span>Avaliações de Clientes</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Acompanhe o feedback e a satisfação dos seus clientes.
          </p>
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-br from-brand-600 to-indigo-700 rounded-2xl p-6 sm:p-8 shadow-md text-white flex flex-col sm:flex-row items-center gap-8 max-w-3xl">
        <div className="text-center sm:text-left">
          <span className="text-5xl font-black">{averageRating}</span>
          <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-400 mt-2 mb-1">
            {[1, 2, 3, 4, 5].map(star => (
              <Star key={star} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="text-sm font-medium text-brand-100">Baseado em {MOCK_REVIEWS.length} avaliações</span>
        </div>

        <div className="hidden sm:block w-px h-20 bg-white/20"></div>

        <div className="flex-1 space-y-3 w-full">
          {[5, 4, 3, 2, 1].map(stars => {
            const count = MOCK_REVIEWS.filter(r => r.rating === stars).length;
            const percent = (count / MOCK_REVIEWS.length) * 100;
            return (
              <div key={stars} className="flex items-center gap-3 text-sm font-medium">
                <div className="flex items-center gap-1 w-12 text-brand-100">
                  <span>{stars}</span>
                  <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                </div>
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${percent}%` }}></div>
                </div>
                <span className="w-8 text-right text-brand-100">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-4 max-w-3xl">
        <h2 className="font-bold text-lg text-slate-900 border-b border-slate-200 pb-2 mt-8">Últimos Feedbacks</h2>

        {MOCK_REVIEWS.map(review => (
          <div key={review.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft-sm hover:shadow-soft-md transition-shadow">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600">
                  {review.clientName.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{review.clientName}</h3>
                  <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                    {review.date} • <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600">{review.service}</span>
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-slate-200'}`} />
                ))}
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-700 font-medium relative italic">
              <Quote className="absolute top-2 right-2 w-12 h-12 text-slate-200/50" />
              &quot;{review.comment}&quot;
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
