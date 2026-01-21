import React from 'react';
import { useThemeContext } from '../context/ThemeContext';

/**
 * ThemeToggle Component
 * Provides a button to toggle between light and dark themes
 */
const ThemeToggle = () => {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Current theme: ${theme}`}
    >
      {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
};

export default ThemeToggle;
