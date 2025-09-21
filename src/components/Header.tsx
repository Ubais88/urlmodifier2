import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const { isDarkMode, toggleTheme } = useApp();

  return (
    <header className="w-full py-6 px-4 border-b border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            URL Modifier
          </h1>
          <div className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
            by <span className="font-semibold text-blue-600 dark:text-blue-400">Mohd Ubais</span>
          </div>
        </div>
        
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 transform hover:scale-105"
          aria-label="Toggle theme"
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 text-yellow-500" />
          ) : (
            <Moon className="w-5 h-5 text-blue-600" />
          )}
        </button>
      </div>
      
      <div className="text-center mt-2 text-sm text-gray-500 dark:text-gray-400 sm:hidden">
        by <span className="font-semibold text-blue-600 dark:text-blue-400">Mohd Ubais</span>
      </div>
    </header>
  );
};