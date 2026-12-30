import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CloudRain,
  Headphones,
  Pause,
  Play,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLofi } from '../context/LofiContext';
import { LOFI_TRACKS } from '../utils/lofiEngine';

export const LofiPlayer: React.FC = () => {
  const { lang, t } = useApp();
  const {
    isPlaying,
    togglePlay,
    stop,
    trackId,
    currentTrack,
    setTrackId,
    volume,
    setVolume,
    rainEnabled,
    setRainEnabled,
  } = useLofi();

  const [expanded, setExpanded] = useState(false);

  return (
    <div className="no-print fixed bottom-4 end-4 z-40 flex flex-col items-end gap-2">
      {/* Expanded Mini-Deck */}
      {expanded && (
        <div
          role="region"
          aria-label={lang === 'ar' ? 'مشغل موسيقى لو-فاي للمذاكرة' : 'Lo-Fi Study Music Player'}
          className="w-72 rounded-2xl border border-shrimp-border bg-shrimp-surface/95 p-4 shadow-shrimp backdrop-blur-md dark:shadow-shrimp-dark"
        >
          <div className="flex items-center justify-between gap-2 border-b border-shrimp-border pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-shrimp-badgeBg text-shrimp-primary">
                <Headphones className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xs font-extrabold text-shrimp-ink">
                  {lang === 'ar' ? 'راديو المذاكرة Lo-Fi' : 'Lo-Fi Study Radio'}
                </div>
                <div className="text-[11px] font-medium text-shrimp-muted">
                  {isPlaying
                    ? lang === 'ar'
                      ? `شغال الآن · ${t(currentTrack.title)}`
                      : `Playing · ${t(currentTrack.title)}`
                    : lang === 'ar'
                      ? 'متوقف حالياً'
                      : 'Paused'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label={lang === 'ar' ? 'تصغير المشغل' : 'Collapse player'}
              className="rounded-lg p-1 text-shrimp-muted hover:bg-shrimp-callout hover:text-shrimp-ink"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Track Presets */}
          <div className="mt-3 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-shrimp-muted">
              {lang === 'ar' ? 'اختر المود' : 'Select Vibe'}
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {LOFI_TRACKS.map((tr) => {
                const active = tr.id === trackId;
                return (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => setTrackId(tr.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'border-shrimp-primary/60 bg-shrimp-badgeBg text-shrimp-badgeText'
                        : 'border-shrimp-border bg-shrimp-bg/70 text-shrimp-muted hover:bg-shrimp-callout hover:text-shrimp-ink'
                    }`}
                  >
                    <span>{t(tr.title)}</span>
                    <span dir="ltr" className="font-mono text-[10px] opacity-80">
                      {tr.bpm} BPM
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rain Ambience + Volume */}
          <div className="mt-3 space-y-2.5 border-t border-shrimp-border pt-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setRainEnabled(!rainEnabled)}
                aria-pressed={rainEnabled}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  rainEnabled
                    ? 'border-shrimp-primary/60 bg-shrimp-badgeBg text-shrimp-badgeText'
                    : 'border-shrimp-border bg-shrimp-bg text-shrimp-muted hover:text-shrimp-ink'
                }`}
              >
                <CloudRain className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'صوت مطر خفيف' : 'Soft Rain'}</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-1 rounded-xl bg-shrimp-primary px-3 py-1.5 text-xs font-extrabold text-white shadow-sm hover:bg-shrimp-primary-hover"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>{lang === 'ar' ? 'إيقاف' : 'Pause'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>{lang === 'ar' ? 'تشغيل' : 'Play'}</span>
                    </>
                  )}
                </button>
                {isPlaying && (
                  <button
                    type="button"
                    onClick={stop}
                    aria-label={lang === 'ar' ? 'إيقاف تام' : 'Stop music'}
                    className="rounded-xl border border-shrimp-border bg-shrimp-bg p-1.5 text-shrimp-muted hover:border-shrimp-primary hover:text-shrimp-primary"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                  </button>
                )}
              </div>
            </div>

            {/* Volume Slider */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setVolume(volume === 0 ? 0.45 : 0)}
                aria-label={lang === 'ar' ? 'كتم الصوت' : 'Mute'}
                className="text-shrimp-muted hover:text-shrimp-primary"
              >
                {volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4 text-shrimp-primary" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                aria-label={lang === 'ar' ? 'مستوى الصوت' : 'Volume'}
                className="h-1.5 w-full cursor-pointer accent-shrimp-primary"
              />
              <span dir="ltr" className="w-8 text-end font-mono text-[10px] text-shrimp-muted">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Compact Floating Pill */}
      <div className="flex items-center gap-1 rounded-full border border-shrimp-border bg-shrimp-surface/95 p-1.5 shadow-shrimp backdrop-blur-md dark:shadow-shrimp-dark">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={
            isPlaying
              ? lang === 'ar'
                ? 'إيقاف موسيقى Lo-Fi'
                : 'Stop Lo-Fi music'
              : lang === 'ar'
                ? 'تشغيل موسيقى Lo-Fi للمذاكرة'
                : 'Play Lo-Fi study music'
          }
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
            isPlaying
              ? 'bg-shrimp-primary text-white shadow-sm'
              : 'bg-shrimp-callout text-shrimp-ink hover:bg-shrimp-badgeBg hover:text-shrimp-badgeText'
          }`}
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{lang === 'ar' ? 'موسيقى Lo-Fi' : 'Lo-Fi Study'}</span>
          {isPlaying && (
            <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
              <span className="w-0.5 animate-pulse bg-white h-2 rounded-full" />
              <span className="w-0.5 animate-pulse bg-white h-3 rounded-full" />
              <span className="w-0.5 animate-pulse bg-white h-1.5 rounded-full" />
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={lang === 'ar' ? 'إعدادات الموسيقى' : 'Music settings'}
          aria-expanded={expanded}
          className="rounded-full p-1.5 text-shrimp-muted transition-colors hover:bg-shrimp-callout hover:text-shrimp-ink"
        >
          {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
};
