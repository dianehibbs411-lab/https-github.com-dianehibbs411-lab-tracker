import React from 'react';
import { BarChart2, DollarSign, Settings } from 'lucide-react';

interface TabNavigationProps {
  activeTab: string;
  onChange: (tab: string) => void;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onChange }) => {
  const tabs = [
    { id: 'execution', label: 'Execution Tracker', icon: BarChart2 },
    { id: 'outcome', label: 'Outcome Dashboard', icon: DollarSign },
    { id: 'planning', label: 'Planning & Setup', icon: Settings },
  ];

  return (
    <div className="flex space-x-1 bg-blue-900/40 p-1 rounded-lg border border-blue-800/50 w-fit mx-auto md:mx-0 backdrop-blur-sm">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              flex items-center px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200
              ${isActive 
                ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20' 
                : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}
            `}
          >
            <Icon className="w-4 h-4 mr-2" />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};