import { ActivityConfig, QuarterlyGoals } from './types';

export const QUARTERLY_GOALS: QuarterlyGoals = {
  gci: 240000,
  units: 19,
  points: 215 // Weekly point goal reference
};

export const DEFAULT_ACTIVITIES: ActivityConfig[] = [
  { id: '1', name: 'High Fives/Contacts', points: 1, goalUnits: 50, maxUnits: 200, isOutcome: false },
  { id: '2', name: 'Appointments Set', points: 3, goalUnits: 5, maxUnits: 20, isOutcome: false },
  { id: '3', name: 'Appointments Conducted', points: 5, goalUnits: 3, maxUnits: 15, isOutcome: false },
  { id: '4', name: 'Open Houses', points: 5, goalUnits: 1, maxUnits: 5, isOutcome: false },
  { id: '5', name: 'Lead Magnets Deployed', points: 5, goalUnits: 1, maxUnits: 10, isOutcome: false },
  { id: '6', name: 'Client Events', points: 5, goalUnits: 1, maxUnits: 5, isOutcome: false },
  { id: '7', name: 'Golden Letters/Expired Packets', points: 1, goalUnits: 10, maxUnits: 100, isOutcome: false },
];

export const PIPELINE_RATES = [
  { label: 'Contacts to Appt Set', rate: '5%' },
  { label: 'Appt Set to Conducted', rate: '70%' },
  { label: 'Conducted to Signed', rate: '25%' },
  { label: 'Signed to Pending', rate: '80%' },
  { label: 'Pending to Closed', rate: '90%' },
];

export const WEEKS = Array.from({ length: 12 }, (_, i) => i + 1);