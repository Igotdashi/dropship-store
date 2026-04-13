'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import TopBar from '@/components/TopBar';
import { useAuth } from '@/lib/auth-context';
import { GAME_LEVELS, getCategoryGroups } from '@/lib/levels';
import { getStats } from '@/lib/progress-store';

const DIFFICULTY_BADGE: Record<string, string> = {
  beginner: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200',
  intermediate: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200',
  advanced: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-red-50 text-red-700 border border-red-200',
};

export default function LearnPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<ReturnType<typeof getStats> | null>(null);
  const categories = getCategoryGroups();

  useEffect(() => {
    setStats(getStats());
  }, []);

  const completedSet = new Set(stats ? Object.keys(stats.completedLevels) : []);

  return (
    <>
      <TopBar title="Learn Python" subtitle={`${completedSet.size} of ${GAME_LEVELS.length} completed`} />

      <div className="p-6 max-w-5xl space-y-8">
        {/* Overall progress */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-surface-700">Overall Progress</span>
            <span className="text-xs text-surface-500">{completedSet.size}/{GAME_LEVELS.length}</span>
          </div>
          <div className="w-full bg-surface-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-500 to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${(completedSet.size / GAME_LEVELS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Categories */}
        {Object.entries(categories).map(([category, levels]) => {
          const completed = levels.filter((l) => completedSet.has(l.id)).length;
          return (
            <div key={category}>
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-base font-bold text-surface-900">{category}</h2>
                <span className="text-xs text-surface-400">{completed}/{levels.length}</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {levels.map((level) => {
                  const isDone = completedSet.has(level.id);
                  const isLocked = level.is_premium && !user?.is_premium;

                  return (
                    <Link
                      key={level.id}
                      href={isLocked ? '/pricing' : `/levels/${level.id}`}
                      className={`bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-4 block relative ${isDone ? 'bg-emerald-50/50 border-emerald-200' : ''} ${isLocked ? 'opacity-60' : ''}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${isDone ? 'bg-emerald-500 text-white' : isLocked ? 'bg-surface-200 text-surface-400' : 'bg-brand-600 text-white'}`}>
                          {isLocked ? (
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                          ) : isDone ? (
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>
                          ) : (
                            level.number
                          )}
                        </div>
                        <span className={DIFFICULTY_BADGE[level.difficulty]}>{level.difficulty}</span>
                      </div>
                      <h3 className="text-sm font-semibold text-surface-900 mb-0.5">{level.title}</h3>
                      <p className="text-xs text-surface-500 line-clamp-1">{level.description}</p>
                      <div className="mt-2 text-xs font-medium text-brand-600">+{level.xp_reward} XP</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
