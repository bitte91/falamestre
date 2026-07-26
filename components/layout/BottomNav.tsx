'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Store, Package, Users, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Início', href: '/', icon: LayoutDashboard },
    { name: 'Negócio', href: '/negocio', icon: Store },
    { name: 'Produtos', href: '/produtos', icon: Package },
    { name: 'Clientes', href: '/clientes', icon: Users },
    { name: 'Perfil', href: '/perfil', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 shadow-lg">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2 px-4 rounded-xl transition-all duration-150 ${
                isActive
                  ? 'text-saas-primary font-bold scale-105'
                  : 'text-slate-400 hover:text-saas-text font-medium'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${isActive ? 'bg-saas-background' : ''}`}>
                <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5] text-saas-primary' : 'stroke-2'}`} />
              </div>
              <span className="text-xs leading-tight mt-1">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
