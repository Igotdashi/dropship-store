'use client';

import React, { useState } from 'react';
import TopBar from '@/components/TopBar';
import { useAuth } from '@/lib/auth-context';

const FREE_FEATURES = ['6 beginner challenges', 'In-browser Python editor', 'Auto-graded test cases', 'Hints system', 'XP & level tracking'];
const PRO_FEATURES = ['All 70+ challenges', '6 worlds (Beginner to Advanced)', '5 real-world projects', 'All achievements', 'Lifetime access', 'Priority new content'];

export default function PricingPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId: user?.id }) });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert(data.message || 'Checkout not configured. Set up Stripe environment variables.');
    } catch { alert('Checkout unavailable. Configure Stripe to enable payments.'); }
    setLoading(false);
  }

  return (
    <>
      <TopBar title="Upgrade to Pro" subtitle="One-time payment. Lifetime access." />
      <div className="p-6 max-w-3xl space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-surface-900">Free</h3>
            <div className="text-3xl font-black text-surface-900 mt-2">$0</div>
            <ul className="mt-4 space-y-2">
              {FREE_FEATURES.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-surface-600">
                  <svg className="w-4 h-4 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 border-2 border-brand-500 relative">
            <span className="absolute -top-3 right-4 badge-blue text-xs">RECOMMENDED</span>
            <h3 className="font-bold text-surface-900">Pro</h3>
            <div className="text-3xl font-black text-surface-900 mt-2">$20 <span className="text-sm font-normal text-surface-500">one-time</span></div>
            {user?.is_premium ? (
              <div className="mt-4 text-center bg-emerald-50 text-emerald-700 font-semibold py-2 rounded-lg text-sm">You have Pro!</div>
            ) : (
              <button onClick={handleCheckout} disabled={loading} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm w-full disabled:opacity-50">
                {loading ? 'Loading...' : 'Get Pro — $20'}
              </button>
            )}
            <ul className="mt-4 space-y-2">
              {PRO_FEATURES.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-surface-600">
                  <svg className="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
