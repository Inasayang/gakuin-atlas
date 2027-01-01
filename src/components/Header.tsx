import { Globe, Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React from 'react';
import type { UIStrings } from '../i18n/translations';
import type { Locale } from '../shared/types';
import { Ruby } from './FuriganaContext';
import { EDITORIAL_EASE } from './MotionPrimitives';

export type ActiveTab = 'universities' | 'map' | 'majors' | 'professors' | 'compare';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  furiganaEnabled: boolean;
  onToggleFurigana: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  compareCount: number;
  t: UIStrings;
}

const LOCALE_OPTIONS: { code: Locale; label: string }[] = [
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'en', label: 'EN' },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  locale,
  onChangeLocale,
  furiganaEnabled,
  onToggleFurigana,
  isDark,
  onToggleTheme,
  compareCount,
  t,
}) => {
  const navItems: { id: ActiveTab; label: string; badge?: number }[] = [
    { id: 'universities', label: t.nav.universities },
    { id: 'map', label: t.nav.map },
    { id: 'majors', label: t.nav.majors },
    { id: 'professors', label: t.nav.professors },
    { id: 'compare', label: t.nav.compare, badge: compareCount },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-[#F8F7F4]/95 backdrop-blur-sm transition-colors duration-200 dark:border-[#272A32] dark:bg-[#111214]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('universities')}
          className="cursor-pointer whitespace-nowrap shrink-0 text-left font-serif text-xl font-semibold tracking-tight text-[#18181B] transition-colors hover:text-[#1B3B5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B5A] dark:text-[#F4F4F5] dark:hover:text-[#5B9BD5] dark:focus-visible:outline-[#5B9BD5]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t.brand}
        </button>

        {/* Zone 2: Clean single-line Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative cursor-pointer py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] dark:focus-visible:outline-[#5B9BD5] ${
                  isActive
                    ? 'text-[#18181B] dark:text-[#F4F4F5]'
                    : 'text-[#57534E] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <span><Ruby text={item.label} /></span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <motion.span
                      key={item.badge}
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                      className="font-mono text-xs font-semibold tabular-nums text-[#B83B2A] dark:text-[#E05A47]"
                    >
                      ({item.badge})
                    </motion.span>
                  )}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#1B3B5A] dark:bg-[#5B9BD5]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language & Dark Mode Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center rounded-md border border-[#E5E2DC] bg-[#FFFFFF] p-0.5 dark:border-[#2B2E36] dark:bg-[#181A1E]"
            role="group"
            aria-label="Language"
          >
            <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-[#78716C] sm:block dark:text-[#71717A]" aria-hidden="true" />
            {LOCALE_OPTIONS.map((opt) => {
              const selected = locale === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLocale(opt.code)}
                  aria-pressed={selected}
                  className={`relative cursor-pointer rounded px-2 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#1B3B5A] dark:focus-visible:outline-[#5B9BD5] ${
                    selected
                      ? 'text-white dark:text-[#111214]'
                      : 'text-[#57534E] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="locale-active-bg"
                      transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                      className="absolute inset-0 rounded bg-[#1B3B5A] dark:bg-[#5B9BD5]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {locale === 'ja' && (
              <motion.button
                key="furigana-toggle"
                type="button"
                role="switch"
                aria-checked={furiganaEnabled}
                aria-label={furiganaEnabled ? t.furigana.turnOff : t.furigana.turnOn}
                title={furiganaEnabled ? t.furigana.turnOff : t.furigana.turnOn}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                whileTap={{ scale: 0.96 }}
                onClick={onToggleFurigana}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] dark:focus-visible:outline-[#5B9BD5] ${
                  furiganaEnabled
                    ? 'border-[#1B3B5A]/40 bg-[#1B3B5A]/8 text-[#1B3B5A] hover:border-[#1B3B5A] dark:border-[#5B9BD5]/50 dark:bg-[#5B9BD5]/12 dark:text-[#7BB3E6] dark:hover:border-[#5B9BD5]'
                    : 'border-[#E5E2DC] bg-[#FFFFFF] text-[#57534E] hover:border-[#1B3B5A] hover:text-[#18181B] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:text-[#A1A1AA] dark:hover:border-[#5B9BD5] dark:hover:text-[#F4F4F5]'
                }`}
              >
                <span className="hidden sm:inline">{t.furigana.label}</span>
                <span className="sm:hidden">{t.furigana.shortLabel}</span>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-3.5 w-6 items-center rounded-full transition-colors ${
                    furiganaEnabled
                      ? 'bg-[#1B3B5A] dark:bg-[#5B9BD5]'
                      : 'bg-[#D4D1C9] dark:bg-[#3A3E48]'
                  }`}
                >
                  <span
                    className={`inline-block h-2.5 w-2.5 rounded-full bg-white shadow-xs transition-transform dark:bg-[#111214] ${
                      furiganaEnabled ? 'translate-x-3' : 'translate-x-0.5'
                    }`}
                  />
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleTheme}
            aria-label={isDark ? t.theme.toLight : t.theme.toDark}
            title={isDark ? t.theme.toLight : t.theme.toDark}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E5E2DC] bg-[#FFFFFF] text-[#18181B] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
          >
            <motion.span
              key={isDark ? 'sun' : 'moon'}
              initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="flex items-center justify-center"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.span>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Bar (compact single row, strictly below 15% mobile sticky cap) */}
      <nav
        aria-label="Mobile Navigation"
        className="flex md:hidden items-center justify-between border-t border-[#E5E2DC] px-2 dark:border-[#272A32]"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex-1 cursor-pointer py-2.5 text-center text-xs font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'text-[#1B3B5A] dark:text-[#5B9BD5]'
                  : 'text-[#57534E] dark:text-[#A1A1AA]'
              }`}
            >
              <Ruby text={item.label} />
              {item.badge !== undefined && item.badge > 0 ? ` (${item.badge})` : ''}
              {isActive && (
                <span className="absolute inset-x-3 bottom-0 h-[2px] bg-[#1B3B5A] dark:bg-[#5B9BD5]" />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
