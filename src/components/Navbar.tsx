'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';

export default function Navbar() {
  const { user, signOut, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-600 to-brand-700 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <span className="text-xl font-bold text-surface-900">
              Dev<span className="text-brand-600">Core</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/learn" className="hover:bg-slate-100 text-slate-600 font-medium px-3 py-2 rounded-lg transition-colors text-sm">Levels</Link>
            {user && <Link href="/dashboard" className="hover:bg-slate-100 text-slate-600 font-medium px-3 py-2 rounded-lg transition-colors text-sm">Dashboard</Link>}
            <Link href="/pricing" className="hover:bg-slate-100 text-slate-600 font-medium px-3 py-2 rounded-lg transition-colors text-sm">Pro</Link>
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-3">
            {loading ? (
              <div className="w-8 h-8 rounded-full bg-surface-200 animate-pulse" />
            ) : user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-brand-50 px-3 py-1.5 rounded-full">
                  <span className="text-brand-600 text-sm font-semibold">{user.xp} XP</span>
                  <span className="text-surface-400">|</span>
                  <span className="text-surface-600 text-sm">Lvl {user.level}</span>
                </div>
                <div className="relative group">
                  <button className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {user.display_name?.charAt(0).toUpperCase() || 'U'}
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-surface-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    <div className="px-4 py-2 border-b border-surface-100">
                      <p className="font-medium text-sm text-surface-900">{user.display_name}</p>
                      <p className="text-xs text-surface-500">{user.email}</p>
                    </div>
                    <Link href="/dashboard" className="block px-4 py-2 text-sm text-surface-700 hover:bg-surface-50">
                      Dashboard
                    </Link>
                    <button
                      onClick={() => signOut()}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/auth/login" className="hover:bg-slate-100 text-slate-600 font-medium px-3 py-2 rounded-lg transition-colors text-sm text-sm">Log In</Link>
                <Link href="/auth/signup" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md text-sm !px-4 !py-2">Start Free</Link>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-surface-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-surface-200 space-y-2">
            <Link href="/learn" className="block px-4 py-2 rounded-lg hover:bg-surface-100">Levels</Link>
            {user && <Link href="/dashboard" className="block px-4 py-2 rounded-lg hover:bg-surface-100">Dashboard</Link>}
            <Link href="/pricing" className="block px-4 py-2 rounded-lg hover:bg-surface-100">Pro</Link>
            {!user && (
              <div className="pt-2 space-y-2 border-t border-surface-200 mt-2">
                <Link href="/auth/login" className="block px-4 py-2 rounded-lg hover:bg-surface-100">Log In</Link>
                <Link href="/auth/signup" className="block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm text-center mx-4">Start Free</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
