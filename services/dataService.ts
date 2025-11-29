import { ActivityConfig, Transaction, WeeklyLog, UserData } from '../types';
import { DEFAULT_ACTIVITIES } from '../constants';

// In a real implementation, these would connect to firebase/firestore
// and use the paths: /artifacts/{__app_id}/users/{userId}/...

const STORAGE_KEY = 'real_estate_tracker_v1';

export const getInitialUserId = (): string => {
  // Simulate getting userId from auth token or params
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('userId') || 'user_' + Math.floor(Math.random() * 10000);
};

export const loadUserData = (userId: string): UserData => {
  const stored = localStorage.getItem(`${STORAGE_KEY}_${userId}`);
  if (stored) {
    return JSON.parse(stored);
  }
  
  // Default Initial State
  return {
    userId,
    activities: DEFAULT_ACTIVITIES,
    logs: {},
    transactions: []
  };
};

export const saveUserData = (data: UserData) => {
  localStorage.setItem(`${STORAGE_KEY}_${data.userId}`, JSON.stringify(data));
};

export const calculateWeeklyPoints = (log: WeeklyLog | undefined, activities: ActivityConfig[]): number => {
  if (!log) return 0;
  let total = 0;
  activities.forEach(act => {
    const qty = log.activities[act.id] || 0;
    total += qty * act.points;
  });
  return total;
};

export const calculateExecutionPct = (actualPoints: number, goalPoints: number): number => {
    if (goalPoints === 0) return 0;
    return Math.min(Math.round((actualPoints / goalPoints) * 100), 1000); // Cap at sensible max for display if needed
};
