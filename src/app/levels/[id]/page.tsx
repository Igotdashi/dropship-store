'use client';

import React, { useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CodeEditor from '@/components/CodeEditor';
import { useAuth } from '@/lib/auth-context';
import { getLevelById, GAME_LEVELS } from '@/lib/levels';

export default function LevelPlayPage() {
  const params = useParams();
  const router = useRouter();
  const { user, updateProgress } = useAuth();
  const level = getLevelById(params.id as string);

  const handleSuccess = useCallback((xp: number) => {
    updateProgress(xp);

    // Save completion to localStorage
    try {
      const saved = localStorage.getItem('pyquest_completed');
      const completed: string[] = saved ? JSON.parse(saved) : [];
      if (!completed.includes(level!.id)) {
        completed.push(level!.id);
        localStorage.setItem('pyquest_completed', JSON.stringify(completed));
      }
    } catch {
      // ignore
    }
  }, [level, updateProgress]);

  if (!level) {
    return (
      <div className="min-h-screen bg-surface-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold text-surface-900 mb-4">Level Not Found</h1>
          <p className="text-surface-600 mb-8">This challenge doesn&apos;t exist.</p>
          <Link href="/levels" className="btn-primary">Back to Levels</Link>
        </div>
      </div>
    );
  }

  // Check premium access
  if (level.is_premium && !user?.is_premium) {
    return (
      <div className="min-h-screen bg-surface-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h1 className="text-4xl font-bold text-surface-900 mb-4">Pro Content</h1>
          <p className="text-surface-600 mb-8">
            This challenge requires a Pro subscription. Upgrade to unlock all {GAME_LEVELS.length} levels!
          </p>
          <Link href="/pricing" className="btn-primary">View Pro Plan</Link>
        </div>
      </div>
    );
  }

  const nextLevel = GAME_LEVELS.find((l) => l.number === level.number + 1);

  return (
    <div className="min-h-screen bg-surface-50 flex flex-col">
      <Navbar />

      {/* Level header */}
      <div className="bg-white border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/levels" className="text-surface-400 hover:text-surface-600 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-0.5 rounded-full">
                    Level {level.number}
                  </span>
                  <span className="text-xs text-surface-500">{level.category}</span>
                </div>
                <h1 className="text-xl font-bold text-surface-900 mt-0.5">{level.title}</h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-brand-50 text-brand-600 font-semibold text-sm px-3 py-1 rounded-full">
                +{level.xp_reward} XP
              </span>
              {nextLevel && (
                <button
                  onClick={() => router.push(`/levels/${nextLevel.id}`)}
                  className="btn-ghost text-sm flex items-center gap-1"
                >
                  Next Level
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        <div className="flex flex-col xl:flex-row gap-6 h-full">
          {/* Instructions */}
          <div className="xl:w-96 shrink-0">
            <div className="card p-6 sticky top-24">
              <div className="prose prose-sm max-w-none">
                <div
                  className="text-surface-700 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: level.instructions
                      .replace(/^# (.+)$/gm, '<h3 class="text-lg font-bold text-surface-900 mt-4 mb-2">$1</h3>')
                      .replace(/^## (.+)$/gm, '<h4 class="text-md font-semibold text-surface-800 mt-3 mb-1.5">$1</h4>')
                      .replace(/`([^`]+)`/g, '<code class="bg-surface-100 text-brand-600 px-1.5 py-0.5 rounded text-xs font-mono">$1</code>')
                      .replace(/```python\n([\s\S]*?)```/g, '<pre class="bg-surface-900 text-green-300 p-3 rounded-lg text-xs font-mono mt-2 mb-2 overflow-x-auto">$1</pre>')
                      .replace(/```\n([\s\S]*?)```/g, '<pre class="bg-surface-100 text-surface-800 p-3 rounded-lg text-xs font-mono mt-2 mb-2 overflow-x-auto">$1</pre>')
                      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                      .replace(/\n- /g, '\n<li class="ml-4 list-disc text-sm">')
                      .replace(/\n\d+\. /g, '\n<li class="ml-4 list-decimal text-sm">')
                      .replace(/\n/g, '<br/>')
                  }}
                />
              </div>
            </div>
          </div>

          {/* Editor */}
          <div className="flex-1 min-h-[600px]">
            <CodeEditor level={level} onSuccess={handleSuccess} />
          </div>
        </div>
      </div>
    </div>
  );
}
