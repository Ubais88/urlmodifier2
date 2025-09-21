import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { ReplacementRule, HistoryEntry, AppContextType } from "../types";
import {
  generateRandomToken,
  validateUrl,
  detectAndReplaceToken,
} from "../utils";

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_RULES: ReplacementRule[] = [
  {
    id: "1",
    key: "https://bb-dc-app.azurewebsites.net",
    value: "http://localhost:5173",
    isDefault: true,
  },
  {
    id: "2",
    key: "[ #token# ]",
    value: generateRandomToken(),
    isDefault: true,
  },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // Theme
  const [isDarkMode, setIsDarkMode] = useState(true);

  // URL Processing
  const [originalUrl, setOriginalUrl] = useState("");
  const [modifiedUrl, setModifiedUrl] = useState("");

  // Rules
  const [rules, setRules] = useState<ReplacementRule[]>(DEFAULT_RULES);

  // History
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("url-forge-theme");
    if (savedTheme) {
      setIsDarkMode(savedTheme === "dark");
    } else {
      // Default to dark mode
      setIsDarkMode(true);
    }

    const savedRules = localStorage.getItem("url-forge-rules");
    if (savedRules) {
      try {
        setRules(JSON.parse(savedRules));
      } catch {
        setRules(DEFAULT_RULES);
      }
    }

    const savedHistory = localStorage.getItem("url-forge-history");
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  // Apply initial theme on mount
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Save theme to localStorage
  useEffect(() => {
    localStorage.setItem("url-forge-theme", isDarkMode ? "dark" : "light");
    // Apply theme to document
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Save rules to localStorage
  useEffect(() => {
    localStorage.setItem("url-forge-rules", JSON.stringify(rules));
  }, [rules]);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem("url-forge-history", JSON.stringify(history));
  }, [history]);

  // Auto-process URL when originalUrl changes and contains token
  useEffect(() => {
    if (originalUrl && validateUrl(originalUrl)) {
      // Check if URL contains token pattern and auto-generate if needed
      // if (originalUrl.includes('[ #token# ]') || originalUrl.includes('[#token#]')) {
      //   const tokenRule = rules.find(rule => rule.key === '[ #token# ]');
      //   if (tokenRule) {
      //     const newToken = generateRandomToken();
      //   }
      // }

      // Process URL with current rules
      let processed = originalUrl;
      rules.forEach((rule) => {
        if (rule.key === "[ #token# ]") {
          processed = detectAndReplaceToken(processed, rule.value);
        } else {
          processed = processed.replace(
            new RegExp(escapeRegExp(rule.key), "g"),
            rule.value
          );
        }
      });
      setModifiedUrl(processed);
    } else {
      setModifiedUrl("");
    }
  }, [originalUrl, rules]);

  const escapeRegExp = (string: string): string => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const addRule = (key: string, value: string) => {
    const newRule: ReplacementRule = {
      id: Date.now().toString(),
      key,
      value,
    };
    setRules([...rules, newRule]);
  };

  const updateRule = (id: string, key: string, value: string) => {
    setRules(
      rules.map((rule) => (rule.id === id ? { ...rule, key, value } : rule))
    );
  };

  const deleteRule = (id: string) => {
    setRules(rules.filter((rule) => rule.id !== id));
  };

  const resetRules = () => {
    const newDefaultRules = DEFAULT_RULES.map((rule) => ({
      ...rule,
      value: rule.key === "[ #token# ]" ? generateRandomToken() : rule.value,
    }));
    setRules(newDefaultRules);
  };

  const addToHistory = (originalUrl: string, modifiedUrl: string) => {
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      originalUrl,
      modifiedUrl,
      timestamp: Date.now(),
    };
    setHistory([entry, ...history.slice(0, 99)]); // Keep only last 100 entries
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const processUrl = () => {
    if (originalUrl && modifiedUrl && originalUrl !== modifiedUrl) {
      addToHistory(originalUrl, modifiedUrl);
    }
  };

  const generateToken = (): string => {
    const token = generateRandomToken();
    setRules(
      rules.map((rule) =>
        rule.key === "[ #token# ]" ? { ...rule, value: token } : rule
      )
    );
    return token;
  };

  const value: AppContextType = {
    isDarkMode,
    toggleTheme,
    originalUrl,
    setOriginalUrl,
    modifiedUrl,
    rules,
    addRule,
    updateRule,
    deleteRule,
    resetRules,
    history,
    addToHistory,
    clearHistory,
    isHistoryOpen,
    setIsHistoryOpen,
    processUrl,
    generateToken,
    validateUrl,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
