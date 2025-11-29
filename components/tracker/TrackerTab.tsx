import React, { useMemo, useState } from 'react';
import { ActivityConfig, UserData, WeeklyLog } from '../../types';
import { QUARTERLY_GOALS, WEEKS } from '../../constants';
import { calculateWeeklyPoints, calculateExecutionPct } from '../../services/dataService';
import { Card } from '../ui/Card';
import { WeekSelector } from './WeekSelector';
import { ActivityTable } from './ActivityTable';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, ReferenceLine, CartesianGrid } from 'recharts';
import { Save, RefreshCw } from 'lucide-react';

interface TrackerTabProps {
  userData: UserData;
  onSaveLog: (week: number, log: WeeklyLog) => void;
  onUpdateActivities: (activities: ActivityConfig[]) => void;
}

export const TrackerTab: React.FC<TrackerTabProps> = ({ userData, onSaveLog, onUpdateActivities }) => {
  const [currentWeek, setCurrentWeek] = useState<number>(1);
  
  // Get current log or create empty default
  const currentLog = useMemo(() => {
    return userData.logs[currentWeek] || { week: currentWeek, activities: {} };
  }, [userData.logs, currentWeek]);

  // Handle Input Changes
  const handleActivityUpdate = (activityId: string, value: number) => {
    const newLog = {
      ...currentLog,
      activities: {
        ...currentLog.activities,
        [activityId]: value
      }
    };
    onSaveLog(currentWeek, newLog);
  };

  const handleResetWeek = () => {
    if (confirm('Are you sure you want to reset this week?')) {
        onSaveLog(currentWeek, { week: currentWeek, activities: {} });
    }
  };

  // Metrics
  const currentPoints = calculateWeeklyPoints(currentLog, userData.activities);
  const executionPct = calculateExecutionPct(currentPoints, QUARTERLY_GOALS.points);
  
  // Chart Data Preparation
  const chartData = useMemo(() => {
    return WEEKS.map(week => {
      const log = userData.logs[week];
      const points = calculateWeeklyPoints(log, userData.activities);
      return {
        name: `W${week}`,
        points,
        goal: QUARTERLY_GOALS.points
      };
    });
  }, [userData]);

  const totalQuarterPoints = chartData.reduce((acc, curr) => acc + curr.points, 0);

  return (
    <div className="space-y-6">
      {/* Header Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-l-4 border-l-pink-500">
          <div className="text-slate-400 text-sm font-medium mb-1">Weekly Score</div>
          <div className="text-3xl font-bold text-white flex items-end gap-2">
            {currentPoints}
            <span className="text-sm text-slate-500 font-normal mb-1">/ {QUARTERLY_GOALS.points} Goal</span>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-l-4 border-l-[#2c4a85]">
           <div className="text-slate-400 text-sm font-medium mb-1">Execution Rate</div>
           <div className="text-3xl font-bold text-white flex items-end gap-2">
            {executionPct}%
            <span className="text-sm text-slate-500 font-normal mb-1">this week</span>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-l-4 border-l-cyan-500">
           <div className="text-slate-400 text-sm font-medium mb-1">Quarter Total</div>
           <div className="text-3xl font-bold text-white">
            {totalQuarterPoints} <span className="text-sm text-slate-500 font-normal">pts</span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Input Area */}
        <div className="lg:col-span-2">
          <Card 
            title="Activity Log" 
            action={
              <div className="flex items-center gap-3">
                 <button 
                  onClick={handleResetWeek}
                  className="text-slate-400 hover:text-red-400 transition-colors p-1"
                  title="Reset Week"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <WeekSelector currentWeek={currentWeek} onChange={setCurrentWeek} />
              </div>
            }
          >
            <ActivityTable 
              activities={userData.activities} 
              log={currentLog} 
              onUpdate={handleActivityUpdate} 
            />
          </Card>
        </div>

        {/* Chart Area */}
        <div className="lg:col-span-1 flex flex-col gap-6">
             <Card title="Performance Trend" className="flex-1 min-h-[300px]">
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis 
                              dataKey="name" 
                              tick={{fill: '#94a3b8', fontSize: 10}} 
                              axisLine={false} 
                              tickLine={false} 
                            />
                            <YAxis 
                              tick={{fill: '#94a3b8', fontSize: 10}} 
                              axisLine={false} 
                              tickLine={false}
                            />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                                cursor={{fill: '#334155', opacity: 0.4}}
                            />
                            <ReferenceLine y={QUARTERLY_GOALS.points} stroke="#f97316" strokeDasharray="3 3" />
                            <Bar dataKey="points" fill="#ec4899" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 text-xs text-slate-500 text-center">
                    Orange line indicates weekly goal ({QUARTERLY_GOALS.points} pts)
                </div>
             </Card>

             <div className="bg-[#2c4a85]/20 p-4 rounded-xl border border-[#2c4a85]/40">
                 <h4 className="text-sm font-semibold text-blue-300 mb-2">Focus Mode</h4>
                 <p className="text-xs text-slate-300 leading-relaxed">
                     Prioritize <b>High Fives/Contacts</b> and <b>Appointments Set</b> early in the week to ensure you hit your outcome targets by Friday.
                 </p>
             </div>
        </div>
      </div>
    </div>
  );
};