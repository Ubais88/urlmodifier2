import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw, Check, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { copyToClipboard } from '../utils';

export const URLProcessor: React.FC = () => {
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
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-8"
    >
      <div className="space-y-6">
        {/* Original URL Input */}
        <div className="space-y-3">
          <label htmlFor="original-url" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Original URL
          </label>
          <div className="flex space-x-3">
            <div className="flex-1">
              <motion.input
                id="original-url"
                type="url"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                placeholder="https://bb-dc-app.azurewebsites.net/api/data?token=[ #token# ]"
                className={`w-full px-4 py-4 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 dark:bg-gray-700/50 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                  !isValidUrl 
                    ? 'border-red-300 dark:border-red-600' 
                    : 'border-gray-300 dark:border-gray-600'
                }`}
                whileFocus={{ scale: 1.01 }}
              />
              <AnimatePresence>
                {!isValidUrl && originalUrl && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    Please enter a valid URL
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <motion.button
              onClick={() => handleCopy(originalUrl, 'original')}
              disabled={!originalUrl}
              className="px-4 py-4 bg-gray-100/80 dark:bg-gray-700/80 border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Copy original URL"
            >
              <AnimatePresence mode="wait">
                {originalCopied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Check className="w-5 h-5 text-green-600" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Modified URL Output */}
        <AnimatePresence>
          {modifiedUrl && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3"
            >
              <label htmlFor="modified-url" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Modified URL
              </label>
              <div className="flex space-x-3">
                <div className="flex-1">
                  <input
                    id="modified-url"
                    type="text"
                    value={modifiedUrl}
                    readOnly
                    className="w-full px-4 py-4 border border-gray-300/50 dark:border-gray-600/50 rounded-xl bg-green-50/80 dark:bg-green-900/30 text-gray-900 dark:text-green-100 focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-medium"
                  />
                </div>
                <motion.button
                  onClick={() => handleCopy(modifiedUrl, 'modified')}
                  className="px-4 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl transition-all duration-200 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="Copy modified URL"
                >
                  <AnimatePresence mode="wait">
                    {modifiedCopied ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Check className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="copy"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Copy className="w-5 h-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <motion.button
            onClick={handleProcess}
            disabled={!isValidUrl || !originalUrl || !modifiedUrl}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all duration-200 shadow-lg flex items-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Zap className="w-5 h-5" />
            <span>Process URL</span>
            <span className="text-xs opacity-75 ml-2">(Ctrl+Enter)</span>
          </motion.button>
          
          <motion.button
            onClick={generateToken}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium rounded-xl transition-all duration-200 shadow-lg flex items-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <RefreshCw className="w-5 h-5" />
            <span>Regenerate Token</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};