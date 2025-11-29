import React from 'react';
import { WEEKS } from '../../constants';
import { ChevronDown } from 'lucide-react';

interface WeekSelectorProps {
  currentWeek: number;
  onChange: (week: number) => void;
}

export const WeekSelector: React.FC<WeekSelectorProps> = ({ currentWeek, onChange }) => {
  return (
    <div className="relative">
      <select
        value={currentWeek}
        onChange={(e) => onChange(Number(e.target.value))}
        className="appearance-none bg-slate-900 border border-slate-700 hover:border-pink-500 text-white pl-4 pr-10 py-2 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-colors w-40"
      >
        {WEEKS.map((w) => (
          <option key={w} value={w}>
            Week {w}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none w-4 h-4" />
    </div>
  );
};