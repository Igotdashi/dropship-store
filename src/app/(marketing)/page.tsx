'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const FEATURES = [
  {
    icon: '🐍',
    title: 'Real Python in Browser',
    description: 'Write and execute real Python code directly in your browser. No installation needed.',
  },
  {
    icon: '🎮',
    title: 'Gamified Learning',
    description: 'Earn XP, level up, and unlock achievements as you progress through challenges.',
  },
  {
    icon: '✅',
    title: 'Instant Feedback',
    description: 'Auto-graded test cases give you immediate feedback on your solutions.',
  },
  {
    icon: '📊',
    title: 'Track Progress',
    description: 'Dashboard shows your stats, streak, and progress across all levels.',
  },
  {
    icon: '💡',
    title: 'Smart Hints',
    description: 'Stuck? Progressive hints guide you without giving away the answer.',
  },
  {
    icon: '🏆',
    title: '12+ Challenges',
    description: 'From Hello World to Decorators — structured path from beginner to advanced.',
  },
];

const STATS = [
  { label: 'Coding Challenges', value: '12+' },
  { label: 'Test Cases', value: '30+' },
  { label: 'Categories', value: '8' },
  { label: 'Hours of Content', value: '10+' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-python-yellow/10" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyYTg3ZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Free to start — No credit card required
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-surface-950 leading-[1.1]">
              Learn Python by
              <br />
              <span className="gradient-text">Writing Code</span>
            </h1>

            <p className="mt-6 text-xl text-surface-600 max-w-2xl mx-auto leading-relaxed">
              Interactive coding challenges with a real Python editor in your browser.
              Auto-graded exercises, instant feedback, and gamified progression.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/learn" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md text-lg !px-8 !py-4">
                Start Coding Free
              </Link>
              <Link href="/pricing" className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all text-lg !px-8 !py-4">
                View Pro Plan
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-surface-900">{stat.value}</div>
                  <div className="text-sm text-surface-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Code Preview */}
          <div className="mt-20 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden shadow-2xl shadow-brand-600/10">
              <div className="flex items-center gap-2 px-4 py-3 bg-surface-900 border-b border-surface-700">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-surface-400 text-sm ml-2 font-mono">level_1.py</span>
              </div>
              <div className="bg-surface-900 p-6 font-mono text-sm leading-relaxed">
                <div>
                  <span className="text-purple-400">{'# Level 1: Hello, Python!'}</span>
                </div>
                <div>
                  <span className="text-blue-400">{'# Write your first Python program'}</span>
                </div>
                <div className="mt-2">
                  <span className="text-yellow-300">print</span>
                  <span className="text-white">(</span>
                  <span className="text-green-400">{'"Hello, World!"'}</span>
                  <span className="text-white">)</span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-green-400">{'>'}</span>
                  <span className="text-white">Hello, World!</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-green-400">{'✓'}</span>
                  <span className="text-green-400">All tests passed!</span>
                  <span className="text-yellow-300 ml-2">+50 XP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900">
              Everything you need to learn Python
            </h2>
            <p className="mt-4 text-lg text-surface-600">
              A complete learning platform built for hands-on practice
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-surface-900 mb-2">{feature.title}</h3>
                <p className="text-surface-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 bg-gradient-to-br from-surface-900 to-surface-800">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to start your Python journey?
            </h2>
            <p className="text-surface-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of learners mastering Python through interactive challenges.
              First 6 levels are completely free.
            </p>
            <Link href="/auth/signup" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md text-lg !px-10 !py-4 !bg-python-yellow !text-surface-900 hover:!bg-yellow-400">
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-600 to-brand-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">D</span>
              </div>
              <span className="font-bold text-surface-900">DevCore</span>
            </div>
            <p className="text-surface-500 text-sm">
              Built for Python learners. Learn by doing.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
