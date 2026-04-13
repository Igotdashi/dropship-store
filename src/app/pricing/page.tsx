'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/lib/auth-context';

const FREE_FEATURES = [
  '6 beginner challenges',
  'In-browser Python editor',
  'Auto-graded test cases',
  'Hints system',
  'XP & level tracking',
  'Basic dashboard',
];

const PRO_FEATURES = [
  'All 12+ challenges',
  'Intermediate & advanced levels',
  'List comprehensions, OOP, Decorators',
  'Priority new content',
  'Solution walkthroughs',
  'Full progress analytics',
  'Lifetime access',
];

export default function PricingPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.message || 'Checkout is not configured yet. Set up Stripe environment variables.');
      }
    } catch {
      alert('Checkout is not available yet. Configure Stripe to enable payments.');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-surface-900">
            Unlock Your Full Python Potential
          </h1>
          <p className="mt-4 text-xl text-surface-600 max-w-2xl mx-auto">
            One-time payment. Lifetime access. All future content included.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free */}
          <div className="card p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-surface-900">Free</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-5xl font-black text-surface-900">$0</span>
                <span className="text-surface-500">forever</span>
              </div>
              <p className="text-surface-600 mt-3 text-sm">
                Perfect for getting started with Python basics.
              </p>
            </div>

            <Link
              href="/levels"
              className="block w-full text-center btn-secondary mb-8"
            >
              Start for Free
            </Link>

            <ul className="space-y-3">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <svg className="w-5 h-5 text-surface-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-surface-700">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro */}
          <div className="card p-8 border-2 border-brand-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-r from-brand-600 to-brand-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
              MOST POPULAR
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-surface-900">Pro</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-5xl font-black text-surface-900">$20</span>
                <span className="text-surface-500">one-time</span>
              </div>
              <p className="text-surface-600 mt-3 text-sm">
                Full access to everything. Pay once, learn forever.
              </p>
            </div>

            {user?.is_premium ? (
              <div className="w-full text-center bg-green-100 text-green-700 font-semibold py-3 rounded-xl mb-8">
                You have Pro access!
              </div>
            ) : (
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full btn-primary mb-8 disabled:opacity-50"
              >
                {loading ? 'Loading...' : 'Get Pro Access — $20'}
              </button>
            )}

            <ul className="space-y-3">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <svg className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-surface-700">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-surface-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'Is this a subscription?',
                a: 'No! It\'s a one-time payment of $20. You get lifetime access to all current and future content.',
              },
              {
                q: 'Can I try before I buy?',
                a: 'Absolutely! The first 6 levels are completely free. Try them out and see if you like the platform.',
              },
              {
                q: 'How does the code editor work?',
                a: 'We use Pyodide to run real Python code directly in your browser. No installation or setup needed.',
              },
              {
                q: 'What if I get stuck?',
                a: 'Every challenge has a progressive hint system and a full solution available. You can also reset and try again.',
              },
            ].map(({ q, a }) => (
              <div key={q} className="card p-6">
                <h3 className="font-semibold text-surface-900">{q}</h3>
                <p className="text-surface-600 text-sm mt-2">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
