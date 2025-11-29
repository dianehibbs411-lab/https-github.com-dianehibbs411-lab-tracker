import React from 'react';
import { ActivityConfig, WeeklyLog } from '../../types';

interface ActivityTableProps {
  activities: ActivityConfig[];
  log: WeeklyLog;
  onUpdate: (activityId: string, value: number) => void;
}

export const ActivityTable: React.FC<ActivityTableProps> = ({ activities, log, onUpdate }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-700 text-xs uppercase tracking-wider text-slate-400">
            <th className="py-3 px-4">Activity</th>
            <th className="py-3 px-4 text-center">Points Value</th>
            <th className="py-3 px-4 text-center">Goal</th>
            <th className="py-3 px-4 text-center w-32">Actual</th>
            <th className="py-3 px-4 text-right">Points Earned</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {activities.map((activity) => {
            const actual = log.activities[activity.id] || 0;
            const pointsEarned = actual * activity.points;
            const isTargetMet = actual >= activity.goalUnits;

            return (
              <tr key={activity.id} className="hover:bg-slate-700/20 transition-colors group">
                <td className="py-3 px-4 font-medium text-slate-200">
                  {activity.name}
                  {activity.isOutcome && <span className="ml-2 text-[10px] bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded border border-orange-500/30">Outcome</span>}
                </td>
                <td className="py-3 px-4 text-center text-slate-400">{activity.points}</td>
                <td className="py-3 px-4 text-center text-slate-400">{activity.goalUnits}</td>
                <td className="py-3 px-4 text-center">
                  <input
                    type="number"
                    min="0"
                    max={activity.maxUnits}
                    value={actual === 0 ? '' : actual}
                    onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        onUpdate(activity.id, Math.min(val, activity.maxUnits));
                    }}
                    className={`
                      w-20 text-center bg-slate-900 border rounded-md py-1 text-sm focus:outline-none focus:ring-2 transition-all
                      ${isTargetMet ? 'border-pink-500/50 text-pink-400 focus:ring-pink-500/50' : 'border-slate-600 text-white focus:border-pink-500 focus:ring-pink-500/50'}
                    `}
                    placeholder="0"
                  />
                </td>
                <td className="py-3 px-4 text-right font-medium text-slate-200">
                  {pointsEarned > 0 ? (
                    <span className="text-pink-400 font-bold">{pointsEarned}</span>
                  ) : (
                    <span className="text-slate-600">0</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};