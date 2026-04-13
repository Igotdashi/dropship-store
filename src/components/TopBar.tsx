'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';

interface TopBarProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function TopBar({ title, subtitle, actions }: TopBarProps) {
  const { user } = useAuth();

  return (
    <header className="h-14 bg-white border-b border-surface-200 flex items-center justify-between px-6 sticky top-0 z-30">
      <div>
        <h1 className="text-lg font-semibold text-surface-900 leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-surface-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {actions}
        {user && (
          <div className="flex items-center gap-2 bg-surface-50 pl-3 pr-1 py-1 rounded-full border border-surface-200">
            <span className="text-xs font-semibold text-brand-600">{user.xp} XP</span>
            <div className="w-6 h-6 bg-gradient-to-br from-brand-500 to-brand-700 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
              {user.level}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
