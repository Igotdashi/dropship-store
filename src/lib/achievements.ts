export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'progress' | 'streak' | 'mastery' | 'xp' | 'project';
  xpBonus: number;
}

export const ACHIEVEMENTS: Achievement[] = [
  // Progress
  { id: 'first_steps', name: 'First Steps', description: 'Complete your first challenge', icon: '🎯', category: 'progress', xpBonus: 25 },
  { id: 'getting_started', name: 'Getting Started', description: 'Complete 5 challenges', icon: '🚀', category: 'progress', xpBonus: 50 },
  { id: 'on_a_roll', name: 'On a Roll', description: 'Complete 10 challenges', icon: '🔥', category: 'progress', xpBonus: 100 },
  { id: 'dedicated', name: 'Dedicated Learner', description: 'Complete 25 challenges', icon: '📚', category: 'progress', xpBonus: 200 },
  { id: 'halfway', name: 'Halfway There', description: 'Complete 35 challenges', icon: '⚡', category: 'progress', xpBonus: 300 },
  { id: 'master', name: 'Python Master', description: 'Complete 50 challenges', icon: '🐍', category: 'progress', xpBonus: 500 },
  { id: 'completionist', name: 'Completionist', description: 'Complete 70 challenges', icon: '👑', category: 'progress', xpBonus: 1000 },

  // Streak
  { id: 'streak_3', name: 'Three-peat', description: '3-day streak', icon: '🔥', category: 'streak', xpBonus: 50 },
  { id: 'streak_7', name: 'Week Warrior', description: '7-day streak', icon: '💪', category: 'streak', xpBonus: 150 },
  { id: 'streak_30', name: 'Unstoppable', description: '30-day streak', icon: '🏆', category: 'streak', xpBonus: 500 },

  // Mastery
  { id: 'first_world', name: 'World Conqueror', description: 'Complete all levels in Basics', icon: '🌍', category: 'mastery', xpBonus: 200 },
  { id: 'perfectionist', name: 'Perfectionist', description: 'Score 100% on 10 challenges', icon: '💎', category: 'mastery', xpBonus: 300 },

  // XP & Level
  { id: 'xp_500', name: 'XP Hunter', description: 'Earn 500 XP', icon: '⭐', category: 'xp', xpBonus: 0 },
  { id: 'xp_2000', name: 'XP Collector', description: 'Earn 2,000 XP', icon: '🌟', category: 'xp', xpBonus: 0 },
  { id: 'xp_5000', name: 'XP Legend', description: 'Earn 5,000 XP', icon: '✨', category: 'xp', xpBonus: 0 },
  { id: 'level_5', name: 'Rising Star', description: 'Reach Level 5', icon: '📈', category: 'xp', xpBonus: 100 },
  { id: 'level_10', name: 'Experienced', description: 'Reach Level 10', icon: '🎖️', category: 'xp', xpBonus: 250 },
  { id: 'level_20', name: 'Veteran', description: 'Reach Level 20', icon: '🏅', category: 'xp', xpBonus: 500 },

  // Projects
  { id: 'project_first', name: 'Builder', description: 'Complete your first project', icon: '🔨', category: 'project', xpBonus: 100 },
  { id: 'project_master', name: 'Architect', description: 'Complete all 5 projects', icon: '🏗️', category: 'project', xpBonus: 500 },
];

export function getAchievementById(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}
