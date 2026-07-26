'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { LandingPage } from '@/components/landing/LandingPage';
import { DashboardHome } from '@/components/dashboard/DashboardHome';

export default function Page() {
  const { user, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-saas-background">
        <div className="w-10 h-10 border-4 border-saas-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <LandingPage />;
  }

  return <DashboardHome />;
}
