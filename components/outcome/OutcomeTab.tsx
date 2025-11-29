import React, { useState } from 'react';
import { UserData, Transaction, TransactionType } from '../../types';
import { QUARTERLY_GOALS } from '../../constants';
import { Card } from '../ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Plus, Trash2 } from 'lucide-react';

interface OutcomeTabProps {
  userData: UserData;
  onAddTransaction: (t: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
}

export const OutcomeTab: React.FC<OutcomeTabProps> = ({ userData, onAddTransaction, onDeleteTransaction }) => {
  const [formState, setFormState] = useState({
    date: new Date().toISOString().split('T')[0],
    type: TransactionType.LISTING,
    amount: '',
    note: ''
  });

  const totalGCI = userData.transactions.reduce((sum, t) => sum + t.gciAmount, 0);
  const totalUnits = userData.transactions.length;

  const gciProgress = Math.min((totalGCI / QUARTERLY_GOALS.gci) * 100, 100);
  const unitProgress = Math.min((totalUnits / QUARTERLY_GOALS.units) * 100, 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.amount) return;
    
    const newTx: Transaction = {
      id: crypto.randomUUID(),
      date: formState.date,
      type: formState.type,
      gciAmount: parseFloat(formState.amount),
      note: formState.note
    };
    
    onAddTransaction(newTx);
    setFormState({ ...formState, amount: '', note: '' });
  };

  const gciChartData = [
      { name: 'Achieved', value: totalGCI },
      { name: 'Remaining', value: Math.max(0, QUARTERLY_GOALS.gci - totalGCI) }
  ];

  return (
    <div className="space-y-6">
        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="GCI Performance" className="relative overflow-hidden">
                <div className="flex flex-col sm:flex-row items-center justify-between">
                    <div className="z-10">
                        <div className="text-4xl font-bold text-white mb-1">
                            ${totalGCI.toLocaleString()}
                        </div>
                        <div className="text-slate-400 text-sm mb-4">
                            of ${QUARTERLY_GOALS.gci.toLocaleString()} Goal
                        </div>
                        <div className="inline-block bg-[#2c4a85]/40 rounded-lg px-3 py-1 text-sm text-blue-200 font-medium border border-blue-500/20">
                            {gciProgress.toFixed(1)}% Achieved
                        </div>
                    </div>
                    <div className="h-32 w-32 relative mt-4 sm:mt-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie 
                                    data={gciChartData} 
                                    innerRadius={40} 
                                    outerRadius={60} 
                                    paddingAngle={5} 
                                    dataKey="value"
                                    stroke="none"
                                >
                                    <Cell fill="#ec4899" /> 
                                    <Cell fill="#1e293b" />
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-500">
                            GCI
                        </div>
                    </div>
                </div>
            </Card>

            <Card title="Units Closed">
                <div className="space-y-6">
                    <div className="flex justify-between items-end">
                        <div>
                            <div className="text-4xl font-bold text-white">{totalUnits}</div>
                            <div className="text-slate-400 text-sm">of {QUARTERLY_GOALS.units} Units</div>
                        </div>
                        <div className="text-pink-500 font-bold text-xl">{unitProgress.toFixed(0)}%</div>
                    </div>
                    {/* Custom Progress Bar */}
                    <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-pink-500 transition-all duration-1000 ease-out"
                            style={{ width: `${unitProgress}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                        <span>0</span>
                        <span>{Math.round(QUARTERLY_GOALS.units / 2)}</span>
                        <span>{QUARTERLY_GOALS.units}</span>
                    </div>
                </div>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Input Form */}
            <div className="lg:col-span-1">
                <Card title="Log Closing" className="h-full">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1">Closing Date</label>
                            <input 
                                type="date"
                                required
                                value={formState.date}
                                onChange={e => setFormState({...formState, date: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-600 rounded-md px-3 py-2 text-white focus:border-pink-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1">Transaction Type</label>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setFormState({...formState, type: TransactionType.LISTING})}
                                    className={`py-2 text-sm rounded-md border transition-colors ${
                                        formState.type === TransactionType.LISTING 
                                        ? 'bg-[#2c4a85]/50 border-blue-500 text-blue-200' 
                                        : 'bg-slate-900 border-slate-600 text-slate-400 hover:border-slate-500'
                                    }`}
                                >
                                    Listing
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormState({...formState, type: TransactionType.BUYER})}
                                    className={`py-2 text-sm rounded-md border transition-colors ${
                                        formState.type === TransactionType.BUYER
                                        ? 'bg-pink-500/20 border-pink-500 text-pink-400' 
                                        : 'bg-slate-900 border-slate-600 text-slate-400 hover:border-slate-500'
                                    }`}
                                >
                                    Buyer
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1">GCI Amount ($)</label>
                            <input 
                                type="number"
                                required
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                                value={formState.amount}
                                onChange={e => setFormState({...formState, amount: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-600 rounded-md px-3 py-2 text-white focus:border-pink-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-400 mb-1">Property Note (Optional)</label>
                            <input 
                                type="text"
                                placeholder="123 Main St..."
                                value={formState.note}
                                onChange={e => setFormState({...formState, note: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-600 rounded-md px-3 py-2 text-white focus:border-pink-500 focus:outline-none"
                            />
                        </div>
                        <button 
                            type="submit"
                            className="w-full bg-[#2c4a85] hover:bg-blue-800 text-white font-medium py-2.5 rounded-md transition-colors flex items-center justify-center gap-2 mt-2 shadow-lg shadow-blue-900/50"
                        >
                            <Plus className="w-4 h-4" />
                            Record Transaction
                        </button>
                    </form>
                </Card>
            </div>

            {/* Transaction List */}
            <div className="lg:col-span-2">
                <Card title="Recent Transactions" className="h-full">
                    <div className="overflow-auto max-h-[400px]">
                        {userData.transactions.length === 0 ? (
                            <div className="text-center py-10 text-slate-500 italic">
                                No transactions recorded yet.
                            </div>
                        ) : (
                            <table className="w-full text-left border-collapse">
                                <thead className="sticky top-0 bg-slate-800 z-10 shadow-sm">
                                    <tr className="text-xs uppercase text-slate-400 border-b border-slate-700">
                                        <th className="px-4 py-3">Date</th>
                                        <th className="px-4 py-3">Type</th>
                                        <th className="px-4 py-3">Note</th>
                                        <th className="px-4 py-3 text-right">GCI</th>
                                        <th className="px-4 py-3 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700/50">
                                    {userData.transactions.map((t) => (
                                        <tr key={t.id} className="hover:bg-slate-700/20 text-sm">
                                            <td className="px-4 py-3 text-slate-300">{t.date}</td>
                                            <td className="px-4 py-3">
                                                <span className={`px-2 py-0.5 rounded text-xs border ${
                                                    t.type === TransactionType.LISTING 
                                                    ? 'bg-blue-900/30 border-blue-800 text-blue-300' 
                                                    : 'bg-pink-900/30 border-pink-800 text-pink-300'
                                                }`}>
                                                    {t.type}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-400 truncate max-w-[150px]">{t.note || '-'}</td>
                                            <td className="px-4 py-3 text-right text-white font-medium">
                                                ${t.gciAmount.toLocaleString()}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <button 
                                                    onClick={() => onDeleteTransaction(t.id)}
                                                    className="text-slate-500 hover:text-red-400 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    </div>
  );
};