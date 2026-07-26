'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-saas-background pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-saas-primary tracking-tight mb-6"
          >
            Seu negócio tem uma história. Nós ajudamos ela chegar aos clientes.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-saas-text mb-10"
          >
            Crie sua presença digital, organize sua empresa e fortaleça sua marca local.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/cadastro"
              className="w-full sm:w-auto px-8 py-3 bg-saas-accent hover:bg-green-600 text-white font-semibold rounded-xl shadow-soft transition-all transform hover:-translate-y-0.5"
            >
              Começar grátis
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-saas-primary font-semibold rounded-xl shadow-soft transition-all"
            >
              Ver demonstração
            </Link>
          </motion.div>
        </div>

        {/* Visual Mockup Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 relative max-w-5xl mx-auto"
        >
          <div className="bg-saas-cards rounded-2xl shadow-soft-lg border border-slate-200 overflow-hidden aspect-video flex items-center justify-center relative">
             <div className="absolute top-0 left-0 right-0 h-10 bg-slate-100 border-b border-slate-200 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
             </div>
             <div className="text-center p-8 mt-10">
               <p className="text-saas-text font-medium text-lg">Dashboard do FalaMestre em computador e celular mostrando métricas do negócio.</p>
               <p className="text-slate-400 text-sm mt-2">(Placeholder Visual)</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
