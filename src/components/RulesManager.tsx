import React, { useState } from 'react';
import { Plus, Edit2, Trash2, RotateCcw, Check, X, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

export const RulesManager: React.FC = () => {
  const { rules, addRule, updateRule, deleteRule, resetRules } = useApp();
  const [newRuleKey, setNewRuleKey] = useState('');
  const [newRuleValue, setNewRuleValue] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editKey, setEditKey] = useState('');
  const [editValue, setEditValue] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleAddRule = () => {
    if (newRuleKey.trim() && newRuleValue.trim()) {
      addRule(newRuleKey.trim(), newRuleValue.trim());
      setNewRuleKey('');
      setNewRuleValue('');
    }
  };

  const handleEditStart = (id: string, key: string, value: string) => {
    setEditingId(id);
    setEditKey(key);
    setEditValue(value);
  };

  const handleEditSave = () => {
    if (editingId && editKey.trim() && editValue.trim()) {
      updateRule(editingId, editKey.trim(), editValue.trim());
      setEditingId(null);
      setEditKey('');
      setEditValue('');
    }
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditKey('');
    setEditValue('');
  };

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
    >
      <div className="p-6">
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-left"
          whileHover={{ scale: 1.01 }}
        >
          <div className="flex items-center space-x-3">
            <Settings className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Replacement Rules
            </h2>
            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full">
              {rules.length}
            </span>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-gray-400"
          >
            ▼
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 space-y-6"
            >
              {/* Reset Rules Button */}
              <div className="flex justify-end">
                <motion.button
                  onClick={resetRules}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-all duration-200 flex items-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Rules</span>
                </motion.button>
              </div>

              {/* Add new rule */}
              <motion.div 
                className="bg-gray-50/80 dark:bg-gray-700/50 rounded-xl p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Add New Rule
                </h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={newRuleKey}
                    onChange={(e) => setNewRuleKey(e.target.value)}
                    placeholder="Find (e.g., https://example.com)"
                    className="flex-1 px-3 py-3 border border-gray-300/50 dark:border-gray-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white transition-all duration-200"
                  />
                  <input
                    type="text"
                    value={newRuleValue}
                    onChange={(e) => setNewRuleValue(e.target.value)}
                    placeholder="Replace with (e.g., http://localhost:3000)"
                    className="flex-1 px-3 py-3 border border-gray-300/50 dark:border-gray-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white transition-all duration-200"
                  />
                  <motion.button
                    onClick={handleAddRule}
                    disabled={!newRuleKey.trim() || !newRuleValue.trim()}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-200 flex items-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add</span>
                  </motion.button>
                </div>
              </motion.div>

              {/* Rules list */}
              <div className="space-y-3">
                <AnimatePresence>
                  {rules.map((rule, index) => (
                    <motion.div
                      key={rule.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-gray-50/80 dark:bg-gray-700/50 rounded-xl p-4 border-l-4 border-blue-500"
                    >
                      {editingId === rule.id ? (
                        <div className="flex flex-col sm:flex-row gap-3">
                          <input
                            type="text"
                            value={editKey}
                            onChange={(e) => setEditKey(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300/50 dark:border-gray-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white"
                          />
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300/50 dark:border-gray-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white"
                          />
                          <div className="flex gap-2">
                            <motion.button
                              onClick={handleEditSave}
                              className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Check className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                              onClick={handleEditCancel}
                              className="px-3 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-all duration-200"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <X className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Find:</span>
                              <code className="px-2 py-1 bg-white/80 dark:bg-gray-800/80 rounded text-sm text-gray-900 dark:text-gray-100 border border-gray-200/50 dark:border-gray-600/50">
                                {rule.key}
                              </code>
                              {rule.isDefault && (
                                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                                  Default
                                </span>
                              )}
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Replace:</span>
                              <code className="px-2 py-1 bg-white/80 dark:bg-gray-800/80 rounded text-sm text-gray-900 dark:text-gray-100 border border-gray-200/50 dark:border-gray-600/50">
                                {rule.value}
                              </code>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <motion.button
                              onClick={() => handleEditStart(rule.id, rule.key, rule.value)}
                              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/50 rounded-lg transition-all duration-200"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Edit rule"
                            >
                              <Edit2 className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                              onClick={() => deleteRule(rule.id)}
                              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/50 rounded-lg transition-all duration-200"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Delete rule"
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {rules.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-8 text-gray-500 dark:text-gray-400"
                >
                  <p>No replacement rules defined.</p>
                  <p className="text-sm">Add your first rule above to get started.</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};