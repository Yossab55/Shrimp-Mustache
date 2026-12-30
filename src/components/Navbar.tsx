import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Languages, Home, Headphones, Pause } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLofi } from '../context/LofiContext';
import { ShrimpMascot } from './ShrimpMascot';

export const Navbar: React.FC = () => {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const { isPlaying, togglePlay } = useLofi();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-shrimp-border bg-shrimp-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-shrimp-primary"
        >
          <ShrimpMascot
            size={42}
            className="shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-arabic-display text-base font-extrabold tracking-tight text-shrimp-ink sm:text-lg">
              شنب الجمبري للإمتحان المفتري
            </span>
            <span className="text-xs font-medium text-shrimp-muted">
              {lang === 'ar'
                ? 'ملخصات الفرقة الرابعة 2026-2027'
                : '2026-2027 4th year summarize'}
            </span>
          </div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {!isHome && (
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-xl border border-shrimp-border bg-shrimp-surface px-3 py-1.5 text-xs font-semibold text-shrimp-ink transition-colors hover:border-shrimp-primary hover:text-shrimp-primary sm:inline-flex"
            >
              <Home className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'الرئيسية' : 'All Courses'}</span>
            </Link>
          )}

          {/* Language Switcher EN | العربية */}
          <div
            className="inline-flex items-center rounded-xl border border-shrimp-border bg-shrimp-surface p-0.5 shadow-sm"
            role="group"
            aria-label={lang === 'ar' ? 'تغيير اللغة' : 'Switch language'}
          >
            <span className="hidden pl-2 pr-1 text-shrimp-muted sm:inline-flex">
              <Languages className="h-3.5 w-3.5" />
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                lang === 'en'
                  ? 'bg-shrimp-primary text-white shadow-sm'
                  : 'text-shrimp-muted hover:text-shrimp-ink'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              className={`font-arabic-display rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                lang === 'ar'
                  ? 'bg-shrimp-primary text-white shadow-sm'
                  : 'text-shrimp-muted hover:text-shrimp-ink'
              }`}
              aria-pressed={lang === 'ar'}
            >
              العربية
            </button>
          </div>

          {/* Quick Lo-Fi Music Toggle */}
          <button
            type="button"
            onClick={togglePlay}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? lang === 'ar'
                  ? 'إيقاف موسيقى Lo-Fi'
                  : 'Stop Lo-Fi music'
                : lang === 'ar'
                  ? 'تشغيل موسيقى Lo-Fi للمذاكرة'
                  : 'Play Lo-Fi study music'
            }
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-shrimp-primary ${
              isPlaying
                ? 'border-shrimp-primary bg-shrimp-primary text-white shadow-sm'
                : 'border-shrimp-border bg-shrimp-surface text-shrimp-ink hover:border-shrimp-primary hover:text-shrimp-primary'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Headphones className="h-3.5 w-3.5 text-shrimp-primary" />
            )}
            <span className="hidden sm:inline">
              {isPlaying
                ? lang === 'ar'
                  ? 'إيقاف Lo-Fi'
                  : 'Stop Lo-Fi'
                : lang === 'ar'
                  ? 'Lo-Fi'
                  : 'Lo-Fi'}
            </span>
          </button>

          {/* Theme Toggle Light / Dark */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? lang === 'ar'
                  ? 'التبديل للوضع الفاتح'
                  : 'Switch to light mode'
                : lang === 'ar'
                  ? 'التبديل للوضع الداكن'
                  : 'Switch to dark mode'
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-shrimp-border bg-shrimp-surface px-3 py-1.5 text-xs font-semibold text-shrimp-ink transition-all hover:border-shrimp-primary hover:text-shrimp-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-shrimp-primary"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-shrimp-tertiary" />
                <span className="hidden md:inline">{lang === 'ar' ? 'فاتح' : 'Light'}</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-shrimp-primary" />
                <span className="hidden md:inline">{lang === 'ar' ? 'داكن' : 'Dark'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
