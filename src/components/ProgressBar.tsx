'use client';

import React from 'react';
import clsx from 'clsx';

interface ProgressBarProps {
  value: number;
  max: number;
  size?: 'sm' | 'md' | 'lg';
  color?: 'brand' | 'green' | 'yellow' | 'purple';
  showLabel?: boolean;
  className?: string;
}

export default function ProgressBar({
  value,
  max,
  size = 'md',
  color = 'brand',
  showLabel = false,
  className,
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.round((value / max) * 100));

  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const colors = {
    brand: 'from-brand-500 to-brand-600',
    green: 'from-green-500 to-emerald-600',
    yellow: 'from-yellow-400 to-amber-500',
    purple: 'from-purple-500 to-violet-600',
  };

  return (
    <div className={clsx('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-sm text-surface-600">{value} / {max}</span>
          <span className="text-sm font-medium text-surface-700">{percentage}%</span>
        </div>
      )}
      <div className={clsx('w-full bg-surface-200 rounded-full overflow-hidden', heights[size])}>
        <div
          className={clsx(
            'h-full bg-gradient-to-r rounded-full transition-all duration-500 ease-out',
            colors[color]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
