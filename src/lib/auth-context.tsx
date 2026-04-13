'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from './supabase';
import type { User } from '@/types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  updateProgress: (xp: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo user for when Supabase is not configured
const DEMO_USER: User = {
  id: 'demo-user',
  email: 'demo@pyquest.dev',
  display_name: 'Python Learner',
  is_premium: false,
  xp: 0,
  level: 1,
  streak_days: 1,
  created_at: new Date().toISOString(),
};

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return !!url && !url.includes('placeholder');
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      // Load demo user from localStorage
      const saved = localStorage.getItem('pyquest_demo_user');
      if (saved) {
        setUser(JSON.parse(saved));
      }
      setLoading(false);
      return;
    }

    // Check Supabase session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadUserProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        loadUserProfile(session.user.id);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function loadUserProfile(userId: string) {
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (data) {
      setUser(data as User);
    }
    setLoading(false);
  }

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseConfigured()) {
      const demoUser = { ...DEMO_USER, email, display_name: email.split('@')[0] };
      setUser(demoUser);
      localStorage.setItem('pyquest_demo_user', JSON.stringify(demoUser));
      return {};
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return {};
  };

  const signUp = async (email: string, password: string, name: string) => {
    if (!isSupabaseConfigured()) {
      const demoUser = { ...DEMO_USER, email, display_name: name };
      setUser(demoUser);
      localStorage.setItem('pyquest_demo_user', JSON.stringify(demoUser));
      return {};
    }

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { error: error.message };

    if (data.user) {
      await supabase.from('users').insert({
        id: data.user.id,
        email,
        display_name: name,
        is_premium: false,
        xp: 0,
        level: 1,
        streak_days: 0,
      });
    }
    return {};
  };

  const signOut = async () => {
    if (!isSupabaseConfigured()) {
      setUser(null);
      localStorage.removeItem('pyquest_demo_user');
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
  };

  const updateProgress = useCallback((xp: number) => {
    setUser((prev) => {
      if (!prev) return prev;
      const newXp = prev.xp + xp;
      const newLevel = Math.floor(newXp / 200) + 1;
      const updated = { ...prev, xp: newXp, level: newLevel };

      if (!isSupabaseConfigured()) {
        localStorage.setItem('pyquest_demo_user', JSON.stringify(updated));
      } else {
        supabase.from('users').update({ xp: newXp, level: newLevel }).eq('id', prev.id);
      }

      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, updateProgress }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
