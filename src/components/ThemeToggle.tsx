import React from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../context/ThemeContext';
import { useTranslation } from 'react-i18next';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabel = false,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { i18n } = useTranslation();
  const isTr = i18n.resolvedLanguage === 'tr';

  const isDark = theme === 'dark';
  const label = isDark
    ? isTr
      ? 'Açık Tema'
      : 'Light Mode'
    : isTr
    ? 'Koyu Tema'
    : 'Dark Mode';

  const actionText = isDark
    ? isTr
      ? 'Açık temaya geç'
      : 'Switch to light mode'
    : isTr
    ? 'Koyu temaya geç'
    : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={actionText}
      title={actionText}
      className={`group relative flex items-center gap-2 p-1.5 text-klever-text-muted hover:text-klever-gold-primary transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-klever-gold-primary rounded-none ${className}`}
    >
      <span className="relative w-5 h-5 flex items-center justify-center">
        {isDark ? (
          <SunIcon
            className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
            aria-hidden="true"
          />
        ) : (
          <MoonIcon
            className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
            aria-hidden="true"
          />
        )}
      </span>

      {showLabel && (
        <span className="text-[11px] tracking-widest uppercase font-medium">
          {label}
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;
