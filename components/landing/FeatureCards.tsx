'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, ShoppingBag, Users } from 'lucide-react';

const features = [
  {
    title: 'Crie seu perfil',
    description: 'Tenha uma vitrine digital profissional para sua empresa.',
    icon: LayoutDashboard,
  },
  {
    title: 'Apresente seus produtos',
    description: 'Mostre serviços, produtos e informações importantes.',
    icon: ShoppingBag,
  },
  {
    title: 'Conecte clientes',
    description: 'Facilite o contato entre empresas e consumidores.',
    icon: Users,
  }
];

export const FeatureCards: React.FC = () => {
  return (
    <section className="py-20 bg-saas-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-saas-primary mb-4">Como funciona</h2>
          <p className="text-saas-text max-w-2xl mx-auto">
            Três passos simples para transformar a presença digital do seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-saas-cards p-8 rounded-2xl shadow-soft border border-slate-100 hover:shadow-soft-md transition-shadow group"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-brand-50 transition-colors">
                  <Icon className="w-7 h-7 text-saas-primary group-hover:text-brand-600 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-saas-primary mb-3">{feature.title}</h3>
                <p className="text-saas-text leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
