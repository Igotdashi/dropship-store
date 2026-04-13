'use client';

import React from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import type { GameLevel } from '@/types';

interface LevelCardProps {
  level: GameLevel;
  status: 'locked' | 'available' | 'completed';
  isPremium: boolean;
  userIsPremium: boolean;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-700',
  intermediate: 'bg-yellow-100 text-yellow-700',
  advanced: 'bg-red-100 text-red-700',
};

export default function LevelCard({ level, status, isPremium, userIsPremium }: LevelCardProps) {
  const isLocked = isPremium && !userIsPremium;
  const isCompleted = status === 'completed';

  return (
    <Link
      href={isLocked ? '/pricing' : `/levels/${level.id}`}
      className={clsx(
        'card p-6 block group relative overflow-hidden',
        isLocked && 'opacity-75',
        isCompleted && 'border-green-200 bg-green-50/50',
        !isLocked && !isCompleted && 'hover:-translate-y-1 transition-transform duration-300'
      )}
    >
      {/* Premium badge */}
      {isPremium && !userIsPremium && (
        <div className="absolute top-4 right-4">
          <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
            PRO
          </span>
        </div>
      )}

      {/* Completed check */}
      {isCompleted && (
        <div className="absolute top-4 right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* Level number */}
      <div className={clsx(
        'w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold mb-4',
        isCompleted
          ? 'bg-green-500 text-white'
          : isLocked
          ? 'bg-surface-200 text-surface-500'
          : 'bg-gradient-to-br from-brand-500 to-brand-700 text-white'
      )}>
        {isLocked ? (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        ) : (
          level.number
        )}
      </div>

      <div className="flex items-center gap-2 mb-2">
        <span className={clsx('text-xs font-medium px-2 py-0.5 rounded-full', difficultyColors[level.difficulty])}>
          {level.difficulty}
        </span>
        <span className="text-xs text-surface-500">{level.category}</span>
      </div>

      <h3 className="text-lg font-bold text-surface-900 mb-1 group-hover:text-brand-600 transition-colors">
        {level.title}
      </h3>
      <p className="text-sm text-surface-600 mb-4 line-clamp-2">
        {level.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-brand-600">+{level.xp_reward} XP</span>
        {isCompleted ? (
          <span className="text-xs text-green-600 font-medium">Completed</span>
        ) : isLocked ? (
          <span className="text-xs text-surface-500">Unlock with Pro</span>
        ) : (
          <span className="text-xs text-brand-600 font-medium group-hover:underline">
            Start Challenge →
          </span>
        )}
      </div>
    </Link>
  );
}
