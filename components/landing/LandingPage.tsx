'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { HeroSection } from './HeroSection';
import { FeatureCards } from './FeatureCards';
import Link from 'next/link';

const benefits = [
  "Mais presença online",
  "Organização do negócio",
  "Informações centralizadas",
  "Maior confiança dos clientes"
];

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-saas-background">
      {/* Navbar Minimalista */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="font-extrabold text-xl tracking-tight text-saas-primary">
            Fala<span className="text-saas-accent">Mestre</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-saas-text hover:text-saas-primary transition-colors">
              Entrar
            </Link>
            <Link href="/cadastro" className="text-sm font-semibold bg-saas-primary text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors">
              Criar conta
            </Link>
          </div>
        </div>
      </nav>

      <main>
        <HeroSection />

        <FeatureCards />

        {/* Seção Benefícios */}
        <section className="py-20 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
              <div className="w-full md:w-1/2">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl font-bold text-saas-primary mb-6"
                >
                  Tudo que você precisa para decolar seu negócio local
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-saas-text text-lg mb-8"
                >
                  Substitua anotações em papel e várias ferramentas por um único lugar. O FalaMestre foi desenhado para ser o seu assistente digital inteligente, simples de usar e pronto para conectar você aos clientes.
                </motion.p>

                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + (index * 0.1) }}
                      className="flex items-center gap-3 text-saas-primary font-medium"
                    >
                      <CheckCircle2 className="w-5 h-5 text-saas-accent" />
                      {benefit}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="w-full md:w-1/2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="aspect-square bg-slate-50 rounded-3xl border border-slate-200 shadow-soft-lg p-8 relative overflow-hidden"
                >
                  {/* Decorative Elements */}
                  <div className="absolute top-10 right-10 w-32 h-32 bg-saas-accent/10 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-10 left-10 w-40 h-40 bg-brand-500/10 rounded-full blur-3xl"></div>

                  <div className="h-full w-full bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center p-6 relative z-10">
                     <div className="w-16 h-16 bg-saas-accent/20 text-saas-accent rounded-2xl flex items-center justify-center mb-4">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                     </div>
                     <h3 className="font-bold text-xl text-saas-primary mb-2">Desempenho Profissional</h3>
                     <p className="text-sm text-saas-text">Painel gerencial simplificado para controle total.</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-24 bg-saas-background text-center px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-saas-primary mb-6">Pronto para digitalizar seu negócio?</h2>
            <p className="text-xl text-saas-text mb-10">Junte-se a milhares de empreendedores que já usam o FalaMestre.</p>
            <Link
              href="/cadastro"
              className="inline-block px-8 py-4 bg-saas-primary hover:bg-slate-800 text-white font-bold text-lg rounded-xl shadow-soft-md transition-all transform hover:-translate-y-1"
            >
              Criar minha conta agora
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
           <div className="text-saas-text text-sm">
             © {new Date().getFullYear()} FalaMestre. Todos os direitos reservados.
           </div>
           <div className="flex gap-6 text-sm font-medium text-saas-text">
             <Link href="#" className="hover:text-saas-primary">Termos</Link>
             <Link href="#" className="hover:text-saas-primary">Privacidade</Link>
             <Link href="#" className="hover:text-saas-primary">Contato</Link>
           </div>
        </div>
      </footer>
    </div>
  );
};
