'use client';

import { GameLevel } from '@/types';

const STORE_KEYS = {
  progress: 'devcore_progress',
  user: 'devcore_demo_user',
  achievements: 'devcore_achievements',
  streak: 'devcore_streak',
  projects: 'devcore_projects',
};

export interface ProgressData {
  completedLevels: Record<string, { completedAt: string; attempts: number; bestCode: string; score: number }>;
  xp: number;
  userLevel: number;
  streak: { current: number; lastDate: string; best: number };
  unlockedWorlds: string[];
  achievements: string[];
  completedProjects: string[];
  totalTimeSpent: number;
}

const DEFAULT_PROGRESS: ProgressData = {
  completedLevels: {},
  xp: 0,
  userLevel: 1,
  streak: { current: 0, lastDate: '', best: 0 },
  unlockedWorlds: ['basics'],
  achievements: [],
  completedProjects: [],
  totalTimeSpent: 0,
};

function getProgress(): ProgressData {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const saved = localStorage.getItem(STORE_KEYS.progress);
    if (!saved) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveProgress(data: ProgressData) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORE_KEYS.progress, JSON.stringify(data));
}

// XP thresholds for each user level
function xpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.3, level - 1));
}

export function getUserLevel(totalXp: number): { level: number; currentXp: number; requiredXp: number } {
  let level = 1;
  let remaining = totalXp;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }
  return { level, currentXp: remaining, requiredXp: xpForLevel(level) };
}

export function completeLevel(
  levelId: string,
  worldId: string,
  xpReward: number,
  code: string,
  score: number
): { xpGained: number; newAchievements: string[]; leveledUp: boolean; newLevel: number } {
  const progress = getProgress();
  const isFirstCompletion = !progress.completedLevels[levelId];
  const xpGained = isFirstCompletion ? xpReward : Math.floor(xpReward * 0.1);

  const prevLevel = getUserLevel(progress.xp);

  progress.completedLevels[levelId] = {
    completedAt: new Date().toISOString(),
    attempts: (progress.completedLevels[levelId]?.attempts || 0) + 1,
    bestCode: code,
    score: Math.max(progress.completedLevels[levelId]?.score || 0, score),
  };

  progress.xp += xpGained;
  const newLevelInfo = getUserLevel(progress.xp);
  progress.userLevel = newLevelInfo.level;

  // Update streak
  const today = new Date().toISOString().split('T')[0];
  const lastDate = progress.streak.lastDate;
  if (lastDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (lastDate === yesterday) {
      progress.streak.current += 1;
    } else if (lastDate !== today) {
      progress.streak.current = 1;
    }
    progress.streak.lastDate = today;
    progress.streak.best = Math.max(progress.streak.best, progress.streak.current);
  }

  // Check world unlocks
  const worldUnlockRules: Record<string, { requiredWorld: string; requiredCompletions: number }> = {
    logic: { requiredWorld: 'basics', requiredCompletions: 5 },
    functions: { requiredWorld: 'logic', requiredCompletions: 5 },
    data_structures: { requiredWorld: 'functions', requiredCompletions: 5 },
    automation: { requiredWorld: 'data_structures', requiredCompletions: 5 },
    projects_world: { requiredWorld: 'automation', requiredCompletions: 3 },
  };

  for (const [worldKey, rule] of Object.entries(worldUnlockRules)) {
    if (!progress.unlockedWorlds.includes(worldKey)) {
      const completionsInRequired = Object.keys(progress.completedLevels)
        .filter((id) => id.startsWith(rule.requiredWorld + '-')).length;
      if (completionsInRequired >= rule.requiredCompletions) {
        progress.unlockedWorlds.push(worldKey);
      }
    }
  }

  // Check achievements
  const newAchievements: string[] = [];
  const totalCompleted = Object.keys(progress.completedLevels).length;

  const achievementChecks: [string, () => boolean][] = [
    ['first_steps', () => totalCompleted >= 1],
    ['getting_started', () => totalCompleted >= 5],
    ['on_a_roll', () => totalCompleted >= 10],
    ['dedicated', () => totalCompleted >= 25],
    ['halfway', () => totalCompleted >= 35],
    ['master', () => totalCompleted >= 50],
    ['completionist', () => totalCompleted >= 70],
    ['streak_3', () => progress.streak.current >= 3],
    ['streak_7', () => progress.streak.current >= 7],
    ['streak_30', () => progress.streak.current >= 30],
    ['first_world', () => {
      const basicsCompleted = Object.keys(progress.completedLevels)
        .filter(id => id.startsWith('basics-')).length;
      return basicsCompleted >= 10;
    }],
    ['xp_500', () => progress.xp >= 500],
    ['xp_2000', () => progress.xp >= 2000],
    ['xp_5000', () => progress.xp >= 5000],
    ['level_5', () => progress.userLevel >= 5],
    ['level_10', () => progress.userLevel >= 10],
    ['level_20', () => progress.userLevel >= 20],
    ['perfectionist', () => Object.values(progress.completedLevels).filter(l => l.score === 100).length >= 10],
    ['project_first', () => progress.completedProjects.length >= 1],
    ['project_master', () => progress.completedProjects.length >= 5],
  ];

  for (const [id, check] of achievementChecks) {
    if (!progress.achievements.includes(id) && check()) {
      progress.achievements.push(id);
      newAchievements.push(id);
    }
  }

  saveProgress(progress);

  return {
    xpGained,
    newAchievements,
    leveledUp: newLevelInfo.level > prevLevel.level,
    newLevel: newLevelInfo.level,
  };
}

export function completeProject(projectId: string) {
  const progress = getProgress();
  if (!progress.completedProjects.includes(projectId)) {
    progress.completedProjects.push(projectId);
  }
  saveProgress(progress);
}

export function isLevelCompleted(levelId: string): boolean {
  return !!getProgress().completedLevels[levelId];
}

export function isWorldUnlocked(worldId: string): boolean {
  return getProgress().unlockedWorlds.includes(worldId);
}

export function getWorldCompletionCount(worldId: string): number {
  const progress = getProgress();
  return Object.keys(progress.completedLevels)
    .filter((id) => id.startsWith(worldId + '-')).length;
}

export function getStats() {
  const progress = getProgress();
  const levelInfo = getUserLevel(progress.xp);
  return {
    xp: progress.xp,
    level: levelInfo.level,
    currentXp: levelInfo.currentXp,
    requiredXp: levelInfo.requiredXp,
    streak: progress.streak,
    totalCompleted: Object.keys(progress.completedLevels).length,
    achievements: progress.achievements,
    unlockedWorlds: progress.unlockedWorlds,
    completedProjects: progress.completedProjects,
    completedLevels: progress.completedLevels,
  };
}

export function getProgressData(): ProgressData {
  return getProgress();
}
