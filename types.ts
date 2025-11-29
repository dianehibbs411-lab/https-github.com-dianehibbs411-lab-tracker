export interface ActivityConfig {
  id: string;
  name: string;
  points: number;
  goalUnits: number;
  maxUnits: number;
  isOutcome: boolean; // true for Listings Taken/Buyer Consults
}

export interface WeeklyLog {
  week: number; // 1 to 12
  activities: Record<string, number>; // { activityId: actualUnitsCompleted }
  // Computed fields are handled at runtime for flexibility, 
  // but we store the raw inputs.
}

export enum TransactionType {
  LISTING = 'Listing',
  BUYER = 'Buyer',
}

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  gciAmount: number;
  note?: string;
}

export interface UserData {
  userId: string;
  activities: ActivityConfig[];
  logs: Record<number, WeeklyLog>; // Keyed by week number
  transactions: Transaction[];
}

export interface QuarterlyGoals {
  gci: number;
  units: number;
  points: number;
}