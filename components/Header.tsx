import React from 'react';

interface HeaderProps {
  activeTab: 'analyze' | 'chat';
  setActiveTab: (tab: 'analyze' | 'chat') => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-chart-line text-white text-sm"></i>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">TradePulse<span className="text-emerald-400">AI</span></span>
          </div>
          <nav className="flex space-x-1 bg-slate-800 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('analyze')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'analyze' 
                  ? 'bg-slate-700 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-750'
              }`}
            >
              <i className="fa-solid fa-magnifying-glass-chart mr-2"></i>
              Analysis
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'chat' 
                  ? 'bg-slate-700 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-750'
              }`}
            >
              <i className="fa-solid fa-robot mr-2"></i>
              Assistant
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};