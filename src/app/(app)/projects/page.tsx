'use client';

import React from 'react';
import Link from 'next/link';
import TopBar from '@/components/TopBar';
import { useAuth } from '@/lib/auth-context';
import { PROJECTS } from '@/lib/projects';

export default function ProjectsPage() {
  const { user } = useAuth();

  return (
    <>
      <TopBar title="Projects" subtitle="Build real-world applications" />

      <div className="p-6 max-w-5xl space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 bg-gradient-to-r from-surface-800 to-surface-900 border-0 text-white">
          <h2 className="font-bold">Learn by building</h2>
          <p className="text-sm text-surface-300 mt-1">
            Apply what you've learned to real-world projects. Each project combines multiple concepts into a practical application.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {PROJECTS.map((project) => {
            const isLocked = project.isPremium && !user?.is_premium;

            return (
              <Link
                key={project.id}
                href={isLocked ? '/pricing' : `/projects/${project.id}`}
                className={`bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-5 block ${isLocked ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-lg`}>
                    {project.icon}
                  </div>
                  <div className="flex gap-2">
                    {isLocked && <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">PRO</span>}
                    <span className={project.difficulty === 'intermediate' ? 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200' : 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-red-50 text-red-700 border border-red-200'}>
                      {project.difficulty}
                    </span>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-surface-900">{project.title}</h3>
                <p className="text-xs text-surface-500 mt-1 line-clamp-2">{project.description}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-surface-400">
                  <span>{project.estimatedTime}</span>
                  <span>{project.steps.length} steps</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {project.concepts.map((c) => (
                    <span key={c} className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 text-[10px]">{c}</span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
