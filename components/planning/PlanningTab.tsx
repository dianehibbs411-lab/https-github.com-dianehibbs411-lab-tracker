import React from 'react';
import { Card } from '../ui/Card';
import { PIPELINE_RATES, QUARTERLY_GOALS } from '../../constants';
import { UserData } from '../../types';
import { Target, Users, TrendingUp } from 'lucide-react';

interface PlanningTabProps {
  userData: UserData;
}

export const PlanningTab: React.FC<PlanningTabProps> = ({ userData }) => {
  return (
    <div className="space-y-6">
        <Card className="bg-gradient-to-r from-slate-900 to-slate-800 border-slate-700">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-white">Execution Plan Overview</h2>
                    <p className="text-slate-400 text-sm mt-1">
                        Tracking Artifact ID: <span className="font-mono text-cyan-400">{userData.userId}</span>
                    </p>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg border border-slate-600">
                    <Target className="w-6 h-6 text-cyan-500" />
                </div>
            </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="Quarterly Targets">
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 text-center">
                        <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Total GCI</div>
                        <div className="text-2xl font-bold text-white">${QUARTERLY_GOALS.gci.toLocaleString()}</div>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 text-center">
                        <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Total Units</div>
                        <div className="text-2xl font-bold text-white">{QUARTERLY_GOALS.units}</div>
                    </div>
                    <div className="col-span-2 bg-slate-900 p-4 rounded-lg border border-slate-700 text-center flex items-center justify-between px-8">
                         <div className="text-left">
                            <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Weekly Points Goal</div>
                            <div className="text-slate-500 text-xs">Based on 12-week year model</div>
                         </div>
                        <div className="text-3xl font-bold text-cyan-400">{QUARTERLY_GOALS.points}</div>
                    </div>
                </div>
            </Card>

            <Card title="Pipeline Conversion Model">
                <div className="space-y-3">
                    {PIPELINE_RATES.map((rate, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-700/50 last:border-0">
                            <span className="text-slate-300 text-sm">{rate.label}</span>
                            <span className="font-mono font-bold text-orange-400">{rate.rate}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-6 p-3 bg-blue-900/20 border border-blue-900/50 rounded-lg">
                    <div className="flex gap-2 items-start">
                         <TrendingUp className="w-4 h-4 text-blue-400 mt-0.5" />
                         <p className="text-xs text-blue-300">
                             <b>Business Logic:</b> Consistent weekly execution of leading indicators (conversations & appointments) is the only controllable lever to hit the lagging indicators (GCI & Units).
                         </p>
                    </div>
                </div>
            </Card>
        </div>
    </div>
  );
};