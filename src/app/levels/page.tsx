'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import LevelCard from '@/components/LevelCard';
import { useAuth } from '@/lib/auth-context';
import { GAME_LEVELS, getCategoryGroups } from '@/lib/levels';

export default function LevelsPage() {
  const { user } = useAuth();
  const categories = getCategoryGroups();

  function getCompletedLevels(): Set<string> {
    if (typeof window === 'undefined') return new Set();
    try {
      const saved = localStorage.getItem('pyquest_completed');
      return new Set(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set();
    }
  }

  const completed = getCompletedLevels();
  const totalCompleted = completed.size;

  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-surface-900">Python Challenges</h1>
          <p className="mt-3 text-lg text-surface-600">
            {totalCompleted} of {GAME_LEVELS.length} completed
          </p>
          <div className="mt-4 max-w-md mx-auto bg-surface-200 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-500 to-green-500 rounded-full transition-all duration-500"
              style={{ width: `${(totalCompleted / GAME_LEVELS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Categories */}
        {Object.entries(categories).map(([category, levels]) => (
          <div key={category} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-2xl font-bold text-surface-900">{category}</h2>
              <span className="bg-surface-200 text-surface-600 text-sm font-medium px-3 py-1 rounded-full">
                {levels.length} levels
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {levels.map((level) => (
                <LevelCard
                  key={level.id}
                  level={level}
                  status={completed.has(level.id) ? 'completed' : 'available'}
                  isPremium={level.is_premium}
                  userIsPremium={user?.is_premium ?? false}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
