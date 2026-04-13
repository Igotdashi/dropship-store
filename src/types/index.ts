export interface User {
  id: string;
  email: string;
  display_name: string;
  avatar_url?: string;
  is_premium: boolean;
  xp: number;
  level: number;
  streak_days: number;
  created_at: string;
}

export interface GameLevel {
  id: string;
  number: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  xp_reward: number;
  is_premium: boolean;
  category: string;
  instructions: string;
  starter_code: string;
  solution: string;
  test_cases: TestCase[];
  hints: string[];
}

export interface TestCase {
  id: string;
  description: string;
  input: string;
  expected_output: string;
  is_hidden: boolean;
}

export interface UserProgress {
  id: string;
  user_id: string;
  level_id: string;
  status: 'locked' | 'available' | 'in_progress' | 'completed';
  score: number;
  attempts: number;
  best_code: string;
  completed_at?: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xp_bonus: number;
  condition: string;
}

export interface ExecutionResult {
  success: boolean;
  output: string;
  error?: string;
  test_results: TestResult[];
  execution_time: number;
}

export interface TestResult {
  test_id: string;
  description: string;
  passed: boolean;
  actual_output: string;
  expected_output: string;
}
