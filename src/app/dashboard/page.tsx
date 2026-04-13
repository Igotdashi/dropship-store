'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ProgressBar from '@/components/ProgressBar';
import { useAuth } from '@/lib/auth-context';
import { GAME_LEVELS } from '@/lib/levels';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('pyquest_completed');
      setCompletedIds(saved ? JSON.parse(saved) : []);
    } catch {
      setCompletedIds([]);
    }
  }, []);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-surface-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="pyodide-spinner" />
        </div>
      </div>
    );
  }

  const totalLevels = GAME_LEVELS.length;
  const freeLevels = GAME_LEVELS.filter((l) => !l.is_premium).length;
  const completedCount = completedIds.length;
  const xpToNext = 200 - (user.xp % 200);
  const nextLevel = GAME_LEVELS.find((l) => !completedIds.includes(l.id));

  const recentCompletions = GAME_LEVELS
    .filter((l) => completedIds.includes(l.id))
    .slice(-5)
    .reverse();

  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-surface-900">
            Welcome back, {user.display_name}!
          </h1>
          <p className="text-surface-600 mt-1">Keep up the momentum. Here&apos;s your progress.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="card p-6">
            <div className="text-3xl font-bold text-brand-600">{user.xp}</div>
            <div className="text-sm text-surface-600 mt-1">Total XP</div>
          </div>
          <div className="card p-6">
            <div className="text-3xl font-bold text-purple-600">Lvl {user.level}</div>
            <div className="text-sm text-surface-600 mt-1">Current Level</div>
          </div>
          <div className="card p-6">
            <div className="text-3xl font-bold text-green-600">{completedCount}</div>
            <div className="text-sm text-surface-600 mt-1">Challenges Done</div>
          </div>
          <div className="card p-6">
            <div className="text-3xl font-bold text-amber-600">{user.streak_days}</div>
            <div className="text-sm text-surface-600 mt-1">Day Streak</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* XP Progress */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-surface-900">Level Progress</h3>
                <span className="text-sm text-surface-500">{xpToNext} XP to Level {user.level + 1}</span>
              </div>
              <ProgressBar
                value={user.xp % 200}
                max={200}
                size="lg"
                color="brand"
                showLabel
              />
            </div>

            {/* Challenge Progress */}
            <div className="card p-6">
              <h3 className="font-semibold text-surface-900 mb-4">Challenge Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-surface-600">Free Challenges</span>
                    <span className="font-medium">{Math.min(completedCount, freeLevels)}/{freeLevels}</span>
                  </div>
                  <ProgressBar value={Math.min(completedCount, freeLevels)} max={freeLevels} color="green" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-surface-600">All Challenges</span>
                    <span className="font-medium">{completedCount}/{totalLevels}</span>
                  </div>
                  <ProgressBar value={completedCount} max={totalLevels} color="purple" />
                </div>
              </div>
            </div>

            {/* Continue Learning */}
            {nextLevel && (
              <Link
                href={`/levels/${nextLevel.id}`}
                className="card p-6 block group bg-gradient-to-r from-brand-600 to-brand-700 text-white hover:-translate-y-0.5 transition-transform"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-brand-200 text-sm font-medium mb-1">Continue Learning</div>
                    <div className="text-xl font-bold">Level {nextLevel.number}: {nextLevel.title}</div>
                    <div className="text-brand-200 text-sm mt-1">{nextLevel.description}</div>
                  </div>
                  <svg className="w-8 h-8 text-white/50 group-hover:text-white/80 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent completions */}
            <div className="card p-6">
              <h3 className="font-semibold text-surface-900 mb-4">Recent Completions</h3>
              {recentCompletions.length === 0 ? (
                <p className="text-surface-500 text-sm">
                  No challenges completed yet. Start your first one!
                </p>
              ) : (
                <div className="space-y-3">
                  {recentCompletions.map((level) => (
                    <div key={level.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 text-green-600 rounded-lg flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-surface-900 truncate">{level.title}</div>
                        <div className="text-xs text-surface-500">+{level.xp_reward} XP</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upgrade CTA */}
            {!user.is_premium && (
              <div className="card p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                <div className="text-2xl mb-2">🚀</div>
                <h3 className="font-bold text-surface-900 mb-2">Unlock Pro</h3>
                <p className="text-sm text-surface-600 mb-4">
                  Get access to all {totalLevels} challenges, advanced topics, and more.
                </p>
                <Link href="/pricing" className="btn-primary w-full text-center block !bg-gradient-to-r !from-amber-500 !to-orange-500 !shadow-amber-500/25">
                  Upgrade to Pro — $20
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
