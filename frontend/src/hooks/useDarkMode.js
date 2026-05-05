import { useEffect, useState } from 'react';

const STORAGE_KEY = 'rd-station-dark-mode';

function getInitialMode() {
  if (typeof window === 'undefined') {
    return false;
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    return saved === 'true';
  }

  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialMode);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDarkMode);
    window.localStorage.setItem(STORAGE_KEY, String(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((previousMode) => !previousMode);
  };

  return { isDarkMode, toggleDarkMode };
}

export default useDarkMode;
