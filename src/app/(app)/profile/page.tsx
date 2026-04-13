'use client';

import React, { useEffect, useState } from 'react';
import TopBar from '@/components/TopBar';
import { useAuth } from '@/lib/auth-context';
import { getStats, getUserLevel } from '@/lib/progress-store';
import { ACHIEVEMENTS, getAchievementById } from '@/lib/achievements';

export default function ProfilePage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<ReturnType<typeof getStats> | null>(null);

  useEffect(() => { setStats(getStats()); }, []);

  if (!stats || !user) return null;

  const levelInfo = getUserLevel(stats.xp);

  return (
    <>
      <TopBar title="Profile" />
      <div className="p-6 max-w-3xl space-y-6">
        {/* User card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {user.display_name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-surface-900">{user.display_name}</h2>
            <p className="text-sm text-surface-500">{user.email}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">Level {levelInfo.level}</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">{stats.xp.toLocaleString()} XP</span>
              {user.is_premium && <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">Pro</span>}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1 items-center text-center">
            <span className="text-2xl font-bold text-surface-900">{stats.totalCompleted}</span>
            <span className="text-xs text-surface-500">Challenges</span>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1 items-center text-center">
            <span className="text-2xl font-bold text-surface-900">{stats.streak.current}</span>
            <span className="text-xs text-surface-500">Day Streak</span>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1 items-center text-center">
            <span className="text-2xl font-bold text-surface-900">{stats.achievements.length}</span>
            <span className="text-xs text-surface-500">Achievements</span>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-surface-900 mb-4">Achievements ({stats.achievements.length}/{ACHIEVEMENTS.length})</h3>
          <div className="grid grid-cols-2 gap-3">
            {ACHIEVEMENTS.map((a) => {
              const earned = stats.achievements.includes(a.id);
              return (
                <div key={a.id} className={`flex items-center gap-3 p-3 rounded-lg border ${earned ? 'bg-white border-surface-200' : 'bg-surface-50 border-surface-100 opacity-40'}`}>
                  <span className="text-2xl">{a.icon}</span>
                  <div>
                    <div className="text-sm font-medium text-surface-900">{a.name}</div>
                    <div className="text-xs text-surface-500">{a.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
