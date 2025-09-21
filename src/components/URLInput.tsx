import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { copyToClipboard } from '../utils';

export const URLInput: React.FC = () => {
  const { 
    originalUrl, 
    setOriginalUrl, 
    modifiedUrl, 
    processUrl, 
    generateToken, 
    validateUrl 
  } = useApp();

  const [originalCopied, setOriginalCopied] = useState(false);
  const [modifiedCopied, setModifiedCopied] = useState(false);
  const [isValidUrl, setIsValidUrl] = useState(true);

  useEffect(() => {
    if (originalUrl) {
      setIsValidUrl(validateUrl(originalUrl));
    } else {
      setIsValidUrl(true);
    }
  }, [originalUrl, validateUrl]);

  useEffect(() => {
    const handleKeyboard = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        handleProcess();
      }
    };

    document.addEventListener('keydown', handleKeyboard);
    return () => document.removeEventListener('keydown', handleKeyboard);
  }, [originalUrl, modifiedUrl]);

  const handleCopy = async (text: string, type: 'original' | 'modified') => {
    const success = await copyToClipboard(text);
    if (success) {
      if (type === 'original') {
        setOriginalCopied(true);
        setTimeout(() => setOriginalCopied(false), 2000);
      } else {
        setModifiedCopied(true);
        setTimeout(() => setModifiedCopied(false), 2000);
      }
    }
  };

  const handleProcess = () => {
    if (isValidUrl && originalUrl && modifiedUrl) {
      processUrl();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 space-y-6">
      <div className="space-y-2">
        <label htmlFor="original-url" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Original URL
        </label>
        <div className="flex space-x-2">
          <div className="flex-1">
            <input
              id="original-url"
              type="url"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              placeholder="https://bb-dc-app.azurewebsites.net/api/data?token=[#token#]"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-700 dark:text-white ${
                !isValidUrl 
                  ? 'border-red-300 dark:border-red-600' 
                  : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {!isValidUrl && originalUrl && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                Please enter a valid URL
              </p>
            )}
          </div>
          <button
            onClick={() => handleCopy(originalUrl, 'original')}
            disabled={!originalUrl}
            className="px-4 py-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            title="Copy original URL"
          >
            {originalCopied ? (
              <Check className="w-5 h-5 text-green-600" />
            ) : (
              <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            )}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="modified-url" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Modified URL
        </label>
        <div className="flex space-x-2">
          <div className="flex-1">
            <input
              id="modified-url"
              type="text"
              value={modifiedUrl}
              readOnly
              placeholder="Modified URL will appear here..."
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            />
          </div>
          <button
            onClick={() => handleCopy(modifiedUrl, 'modified')}
            disabled={!modifiedUrl}
            className="px-4 py-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            title="Copy modified URL"
          >
            {modifiedCopied ? (
              <Check className="w-5 h-5 text-green-600" />
            ) : (
              <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleProcess}
          disabled={!isValidUrl || !originalUrl || !modifiedUrl}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105"
        >
          Process URL <span className="text-xs opacity-75">(Ctrl+Enter)</span>
        </button>
        
        <button
          onClick={generateToken}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Regenerate Token</span>
        </button>
      </div>
    </div>
  );
};