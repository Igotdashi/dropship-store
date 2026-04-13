'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import TopBar from '@/components/TopBar';
import ProgressBar from '@/components/ProgressBar';
import { useAuth } from '@/lib/auth-context';
import { getStats, getUserLevel } from '@/lib/progress-store';
import { GAME_LEVELS } from '@/lib/levels';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<ReturnType<typeof getStats> | null>(null);

  useEffect(() => {
    setStats(getStats());
  }, []);

  if (!stats || !user) return null;

  const levelInfo = getUserLevel(stats.xp);
  const completedCount = stats.totalCompleted;
  const totalLevels = GAME_LEVELS.length;
  const nextLevel = GAME_LEVELS.find((l) => !stats.completedLevels[l.id]);

  return (
    <>
      <TopBar title={`Welcome back, ${user.display_name}`} subtitle="Here's your learning progress" />

      <div className="p-6 space-y-6 max-w-6xl">
        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1">
            <span className="text-xs font-medium text-surface-500 uppercase tracking-wider">Total XP</span>
            <span className="text-2xl font-bold text-surface-900">{stats.xp.toLocaleString()}</span>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1">
            <span className="text-xs font-medium text-surface-500 uppercase tracking-wider">Level</span>
            <span className="text-2xl font-bold text-brand-600">{levelInfo.level}</span>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1">
            <span className="text-xs font-medium text-surface-500 uppercase tracking-wider">Completed</span>
            <span className="text-2xl font-bold text-emerald-600">{completedCount}</span>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1">
            <span className="text-xs font-medium text-surface-500 uppercase tracking-wider">Streak</span>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold text-amber-600">{stats.streak.current}</span>
              <span className="text-sm text-surface-400">days</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-4">
            {/* Level progress card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-surface-900">Level Progress</h3>
                <span className="text-xs text-surface-500">
                  {levelInfo.currentXp} / {levelInfo.requiredXp} XP to Level {levelInfo.level + 1}
                </span>
              </div>
              <ProgressBar value={levelInfo.currentXp} max={levelInfo.requiredXp} size="md" color="brand" />
            </div>

            {/* Challenge progress */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-surface-900 mb-3">Challenge Progress</h3>
              <div className="flex items-center justify-between text-xs text-surface-500 mb-1.5">
                <span>Completed</span>
                <span>{completedCount} / {totalLevels}</span>
              </div>
              <ProgressBar value={completedCount} max={totalLevels} size="sm" color="green" />
            </div>

            {/* Continue learning */}
            {nextLevel && (
              <Link href={`/levels/${nextLevel.id}`} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 block group hover:shadow-md transition-shadow bg-gradient-to-r from-brand-600 to-brand-700 text-white border-0">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-medium text-brand-200">Continue Learning</span>
                    <h3 className="text-base font-bold mt-0.5">Level {nextLevel.number}: {nextLevel.title}</h3>
                    <p className="text-xs text-brand-200 mt-1 line-clamp-1">{nextLevel.description}</p>
                  </div>
                  <svg className="w-5 h-5 text-white/40 group-hover:text-white/70 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                </div>
              </Link>
            )}
          </div>

          {/* Sidebar column */}
          <div className="space-y-4">
            {/* Achievements */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-surface-900 mb-3">Achievements</h3>
              {stats.achievements.length === 0 ? (
                <p className="text-xs text-surface-400">Complete challenges to earn achievements.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {stats.achievements.slice(0, 8).map((id) => (
                    <span key={id} className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">{id.replace(/_/g, ' ')}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Quick links */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-2">
              <h3 className="text-sm font-semibold text-surface-900 mb-2">Quick Links</h3>
              <Link href="/learn" className="border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium px-4 py-2 rounded-lg transition-all text-sm w-full text-center block">Browse Levels</Link>
              <Link href="/projects" className="border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium px-4 py-2 rounded-lg transition-all text-sm w-full text-center block">Projects</Link>
            </div>

            {/* Upgrade */}
            {!user.is_premium && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                <h3 className="text-sm font-bold text-surface-900 mb-1">Unlock Pro</h3>
                <p className="text-xs text-surface-600 mb-3">
                  Access all {totalLevels} challenges and projects.
                </p>
                <Link href="/pricing" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md w-full text-center block text-sm !bg-gradient-to-r !from-amber-500 !to-orange-500">
                  Upgrade — $20
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
