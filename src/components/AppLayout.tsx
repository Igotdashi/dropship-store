'use client';

import React, { useState } from 'react';
import clsx from 'clsx';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-surface-50">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      <div className={clsx(
        'transition-all duration-300',
        'lg:ml-60',
        collapsed && 'lg:!ml-[72px]'
      )}>
        <Navbar sidebarAware />
        <main className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
