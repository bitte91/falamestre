'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon: Icon, trend, trendUp }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-saas-cards p-6 rounded-2xl shadow-soft border border-slate-100"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-saas-text font-medium text-sm">{title}</h3>
        <div className="w-10 h-10 rounded-xl bg-saas-background flex items-center justify-center">
          <Icon className="w-5 h-5 text-saas-primary" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <p className="text-3xl font-bold text-saas-primary">{value}</p>
        {trend && (
          <span className={`text-sm font-semibold ${trendUp ? 'text-saas-accent' : 'text-rose-500'}`}>
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
};
