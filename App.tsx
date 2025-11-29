import React, { useEffect, useState } from 'react';
import { TabNavigation } from './components/TabNavigation';
import { TrackerTab } from './components/tracker/TrackerTab';
import { OutcomeTab } from './components/outcome/OutcomeTab';
import { PlanningTab } from './components/planning/PlanningTab';
import { getInitialUserId, loadUserData, saveUserData } from './services/dataService';
import { UserData, WeeklyLog, ActivityConfig, Transaction } from './types';
import { Home, LayoutDashboard, Phone, Mail, Globe, Instagram } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('execution');
  const [userData, setUserData] = useState<UserData | null>(null);

  // Initialization
  useEffect(() => {
    const userId = getInitialUserId();
    const data = loadUserData(userId);
    setUserData(data);
  }, []);

  // Persistence Wrapper
  const handleDataUpdate = (newData: UserData) => {
    setUserData(newData);
    saveUserData(newData);
  };

  // Handlers
  const handleSaveLog = (week: number, log: WeeklyLog) => {
    if (!userData) return;
    const newLogs = { ...userData.logs, [week]: log };
    handleDataUpdate({ ...userData, logs: newLogs });
  };

  const handleUpdateActivities = (activities: ActivityConfig[]) => {
    if (!userData) return;
    handleDataUpdate({ ...userData, activities });
  };

  const handleAddTransaction = (transaction: Transaction) => {
      if (!userData) return;
      handleDataUpdate({
          ...userData,
          transactions: [transaction, ...userData.transactions]
      });
  };

  const handleDeleteTransaction = (id: string) => {
      if (!userData) return;
      handleDataUpdate({
          ...userData,
          transactions: userData.transactions.filter(t => t.id !== id)
      });
  };

  if (!userData) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 text-pink-500">
            <div className="animate-pulse flex flex-col items-center">
                <Home className="w-12 h-12 mb-4" />
                <span className="text-xl font-light text-slate-200">Loading Tracker...</span>
            </div>
        </div>
    );
  }

  // Brand Colors
  // Navy: bg-[#2c4a85] (approx match to footer)
  // Pink: text-pink-500

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Top Bar - Brand Navy */}
      <header className="bg-[#2c4a85] border-b border-blue-800 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between h-auto md:h-20 py-4 md:py-0 gap-4">
            <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-full shadow-sm">
                    <Home className="w-6 h-6 text-[#2c4a85]" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-white font-serif">
                    Houston Homes <span className="font-light italic">with Diane</span>
                  </h1>
                  <p className="text-blue-100 text-xs tracking-wider uppercase">Execution Tracker</p>
                </div>
            </div>
            
            <TabNavigation activeTab={activeTab} onChange={setActiveTab} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <div className="transition-opacity duration-300 ease-in-out">
            {activeTab === 'execution' && (
            <TrackerTab 
                userData={userData} 
                onSaveLog={handleSaveLog} 
                onUpdateActivities={handleUpdateActivities} 
            />
            )}
            
            {activeTab === 'outcome' && (
            <OutcomeTab 
                userData={userData}
                onAddTransaction={handleAddTransaction}
                onDeleteTransaction={handleDeleteTransaction}
            />
            )}
            
            {activeTab === 'planning' && (
            <PlanningTab userData={userData} />
            )}
        </div>
      </main>

      {/* Brand Footer */}
      <footer className="bg-[#2c4a85] text-white py-6 border-t border-blue-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                 <h3 className="font-bold text-lg">Diane Hibbs</h3>
                 <p className="text-blue-200 text-sm">Real Estate Professional</p>
              </div>
              
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-pink-300" />
                    <span>918-688-1428</span>
                    <span className="hidden md:inline text-blue-400">|</span>
                    <span>281-925-7542</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-pink-300" />
                    <a href="mailto:dianehibbs411@gmail.com" className="hover:text-pink-200 transition-colors">dianehibbs411@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-pink-300" />
                    <a href="https://dianesellsHTX.com" target="_blank" rel="noreferrer" className="hover:text-pink-200 transition-colors">dianesellsHTX.com</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-pink-300" />
                    <span>@HoustonHomesWithDiane</span>
                  </div>
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;