export interface ReplacementRule {
  id: string;
  key: string;
  value: string;
  isDefault?: boolean;
}

export interface HistoryEntry {
  id: string;
  originalUrl: string;
  modifiedUrl: string;
  timestamp: number;
}

export interface AppContextType {
  // Theme
  isDarkMode: boolean;
  toggleTheme: () => void;
  
  // URL Processing
  originalUrl: string;
  setOriginalUrl: (url: string) => void;
  modifiedUrl: string;
  
  // Rules
  rules: ReplacementRule[];
  addRule: (key: string, value: string) => void;
  updateRule: (id: string, key: string, value: string) => void;
  deleteRule: (id: string) => void;
  resetRules: () => void;
  
  // History
  history: HistoryEntry[];
  addToHistory: (originalUrl: string, modifiedUrl: string) => void;
  clearHistory: () => void;
  isHistoryOpen: boolean;
  setIsHistoryOpen: (open: boolean) => void;
  
  // Utils
  processUrl: () => void;
  generateToken: () => string;
  validateUrl: (url: string) => boolean;
}