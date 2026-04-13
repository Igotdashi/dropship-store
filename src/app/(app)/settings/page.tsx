'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import TopBar from '@/components/TopBar';
import { useAuth } from '@/lib/auth-context';

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    router.push('/');
  }

  function handleClearProgress() {
    if (confirm('This will reset all your progress. Are you sure?')) {
      localStorage.removeItem('devcore_progress');
      localStorage.removeItem('devcore_demo_user');
      window.location.reload();
    }
  }

  return (
    <>
      <TopBar title="Settings" />
      <div className="p-6 max-w-2xl space-y-6">
        {/* Account */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-surface-900 mb-4">Account</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-surface-100">
              <span className="text-surface-500">Name</span>
              <span className="text-surface-900 font-medium">{user?.display_name}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-surface-100">
              <span className="text-surface-500">Email</span>
              <span className="text-surface-900 font-medium">{user?.email}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-surface-500">Plan</span>
              <span className={user?.is_premium ? 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200' : 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200'}>
                {user?.is_premium ? 'Pro' : 'Free'}
              </span>
            </div>
          </div>
        </div>

        {/* Danger zone */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 border-red-200">
          <h3 className="text-sm font-semibold text-red-700 mb-4">Danger Zone</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-surface-900">Reset Progress</div>
                <div className="text-xs text-surface-500">Clears all your XP, completions, and achievements</div>
              </div>
              <button onClick={handleClearProgress} className="text-sm text-red-600 hover:text-red-700 font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
                Reset
              </button>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-surface-100">
              <div>
                <div className="text-sm font-medium text-surface-900">Sign Out</div>
                <div className="text-xs text-surface-500">Sign out of your account</div>
              </div>
              <button onClick={handleSignOut} className="text-sm text-red-600 hover:text-red-700 font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
