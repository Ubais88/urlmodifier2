import React from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { URLProcessor } from './components/URLProcessor';
import { RulesManager } from './components/RulesManager';
import { HistoryModal } from './components/HistoryModal';
import { useApp } from './context/AppContext';

const AppContent: React.FC = () => {
  const { isDarkMode } = useApp();

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDarkMode 
        ? 'dark bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
    }`}>
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        <URLProcessor />
        <RulesManager />
      </main>

      <HistoryModal />
      
      <footer className="mt-20 py-8 text-center text-gray-500 dark:text-gray-400 text-sm border-t border-gray-200/20 dark:border-gray-700/30">
        <div className="max-w-4xl mx-auto px-6">
          <p className="font-medium">
            Crafted with ❤️ by <span className="text-blue-600 dark:text-blue-400 font-semibold">Mohd Ubais</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;