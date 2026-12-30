import React, { useState } from 'react';
import katex from 'katex';
import {
  AlertTriangle,
  Check,
  Copy,
  Flame,
  FileText,
  Lightbulb,
  Maximize2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ContentBlock,
  ExamTag,
  FilterMode,
} from '../types/course';
import { RichText } from './RichText';

export function matchesFilter(block: ContentBlock, filter: FilterMode): boolean {
  if (filter === 'all') return true;

  if (filter === 'formulas') {
    if (block.type === 'math' || Boolean(block.isFormula)) return true;
    if (block.type === 'bullets') {
      return block.items.some((it) => Boolean(it.isFormula));
    }
    return false;
  }

  if (filter === 'repeated') {
    if (block.type === 'callout') {
      return block.variant === 'repeated-exam';
    }
    if (block.examTag === 'repeated') return true;
    if (block.type === 'bullets') {
      return block.items.some((it) => it.examTag === 'repeated');
    }
    return false;
  }

  if (filter === 'exam-questions') {
    if (block.isExamQuestion) return true;
    if (block.type === 'callout') {
      return (
        block.variant === 'repeated-exam' ||
        block.variant === 'on-exam' ||
        block.variant === 'exam-trap'
      );
    }
    if (block.examTag) return true;
    if (block.type === 'bullets') {
      return block.items.some((it) => Boolean(it.examTag) || Boolean(it.isExamQuestion));
    }
    return false;
  }

  return true;
}

const ExamBadge: React.FC<{ tag: ExamTag; source?: string }> = ({ tag, source }) => {
  const { lang } = useApp();

  const labelMap: Record<ExamTag, { en: string; ar: string; icon: string }> = {
    repeated: {
      en: 'Repeated on Exam',
      ar: 'متكرر في الامتحانات',
      icon: '🔥',
    },
    'on-exam': {
      en: 'On Exam',
      ar: 'جاء في الامتحان',
      icon: '📝',
    },
    trap: {
      en: 'Exam Trap',
      ar: 'فخ امتحان',
      icon: '⚠️',
    },
  };

  const info = labelMap[tag];

  return (
    <span className="inline-flex flex-wrap items-center gap-1 rounded-full border border-shrimp-badgeBorder bg-shrimp-badgeBg px-2.5 py-0.5 text-[11px] font-bold text-shrimp-badgeText">
      <span aria-hidden="true">{info.icon}</span>
      <span>{lang === 'ar' ? info.ar : info.en}</span>
      {source && (
        <span className="opacity-85 font-semibold" dir="ltr">
          · {source}
        </span>
      )}
    </span>
  );
};

interface BlockRendererProps {
  block: ContentBlock;
  filter?: FilterMode;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ block, filter = 'all' }) => {
  const { lang, t } = useApp();
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  switch (block.type) {
    case 'heading': {
      const HeadingTag = block.level === 2 ? 'h2' : block.level === 3 ? 'h3' : 'h4';
      const sizeClass =
        block.level === 2
          ? 'text-xl sm:text-2xl font-extrabold mt-6 mb-3 pb-2 border-b border-shrimp-border'
          : block.level === 3
            ? 'text-lg sm:text-xl font-bold mt-5 mb-2.5'
            : 'text-base sm:text-lg font-bold mt-4 mb-2';

      return (
        <div className="flex flex-wrap items-center gap-2.5">
          <HeadingTag id={block.id} className={`${sizeClass} text-shrimp-ink`}>
            <RichText text={t(block.text)} />
          </HeadingTag>
          {block.examTag && <ExamBadge tag={block.examTag} source={block.examSource} />}
        </div>
      );
    }

    case 'paragraph': {
      return (
        <div className="my-3 text-[15px] leading-relaxed text-shrimp-ink/95 sm:text-base">
          {block.examTag && (
            <div className="mb-1.5">
              <ExamBadge tag={block.examTag} source={block.examSource} />
            </div>
          )}
          <p>
            <RichText text={t(block.text)} />
          </p>
        </div>
      );
    }

    case 'bullets': {
      const visibleItems =
        filter === 'repeated' && block.examTag !== 'repeated'
          ? block.items.filter((it) => it.examTag === 'repeated')
          : filter === 'exam-questions' && !block.isExamQuestion && !block.examTag
            ? block.items.filter((it) => Boolean(it.examTag) || Boolean(it.isExamQuestion))
            : filter === 'formulas' && !block.isFormula
              ? block.items.filter((it) => Boolean(it.isFormula))
              : block.items;

      const itemsToRender = visibleItems.length > 0 ? visibleItems : block.items;

      return (
        <div className="my-4">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {block.title && (
              <p className="text-sm font-bold text-shrimp-ink sm:text-base">
                <RichText text={t(block.title)} />
              </p>
            )}
            {block.examTag && <ExamBadge tag={block.examTag} source={block.examSource} />}
          </div>
          <ul className="space-y-2.5">
            {itemsToRender.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[15px] leading-relaxed text-shrimp-ink/95 sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-shrimp-primary"
                />
                <div className="min-w-0 flex-1">
                  <RichText text={t(item.text)} />
                  {item.examTag && (
                    <span className="ms-2 inline-block align-middle">
                      <ExamBadge tag={item.examTag} source={item.examSource} />
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case 'table': {
      return (
        <div className="print-break-avoid my-5 overflow-hidden rounded-2xl border border-shrimp-border bg-shrimp-surface shadow-sm">
          {(block.caption || block.examTag) && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-shrimp-border bg-shrimp-callout/70 px-4 py-2.5">
              {block.caption && (
                <span className="text-xs font-bold uppercase tracking-wide text-shrimp-muted sm:text-sm">
                  <RichText text={t(block.caption)} />
                </span>
              )}
              {block.examTag && <ExamBadge tag={block.examTag} source={block.examSource} />}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-shrimp-border bg-shrimp-callout/50">
                  {block.headers.map((h, i) => (
                    <th
                      key={i}
                      className="px-4 py-3 text-start text-xs font-extrabold uppercase tracking-wider text-shrimp-ink sm:text-sm"
                    >
                      <RichText text={t(h)} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-shrimp-border/70">
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="transition-colors hover:bg-shrimp-callout/30"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-4 py-3 align-top text-sm leading-relaxed text-shrimp-ink/95"
                      >
                        <RichText text={t(cell)} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    case 'code': {
      return (
        <div
          dir="ltr"
          className="ltr-isolate print-break-avoid my-5 overflow-hidden rounded-2xl border border-shrimp-border bg-[#1D110E] text-[#FDF2ED] shadow-sm"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#3D231C] bg-[#281612] px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#3D231C] px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-[#FFA07A]">
                {block.language}
              </span>
              {block.caption && (
                <span className="text-xs font-medium text-[#CBA89D]">
                  {t(block.caption)}
                </span>
              )}
              {block.examTag && <ExamBadge tag={block.examTag} source={block.examSource} />}
            </div>
            <button
              type="button"
              onClick={() => handleCopy(block.code)}
              className="no-print inline-flex items-center gap-1 rounded-lg border border-[#4D2D24] bg-[#361E18] px-2.5 py-1 text-xs font-semibold text-[#FDF2ED] transition-colors hover:border-[#FF6E52] hover:text-[#FF856D]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed sm:text-sm">
            <code>{block.code}</code>
          </pre>
        </div>
      );
    }

    case 'math': {
      const html = katex.renderToString(block.latex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });

      return (
        <div className="print-break-avoid my-5 rounded-2xl border border-shrimp-border bg-shrimp-callout/65 p-4 shadow-sm">
          {(block.caption || block.examTag) && (
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              {block.caption && (
                <span className="text-xs font-bold text-shrimp-muted sm:text-sm">
                  <RichText text={t(block.caption)} />
                </span>
              )}
              {block.examTag && <ExamBadge tag={block.examTag} source={block.examSource} />}
            </div>
          )}
          <div
            dir="ltr"
            className="ltr-isolate overflow-x-auto rounded-xl bg-shrimp-surface px-4 py-3 text-shrimp-ink border border-shrimp-border/70"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      );
    }

    case 'image': {
      return (
        <>
          <figure className="print-break-avoid my-5 overflow-hidden rounded-2xl border border-shrimp-border bg-shrimp-surface p-3 shadow-sm">
            <div className="relative group">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="block w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-shrimp-primary"
                aria-label={
                  lang === 'ar'
                    ? `تكبير الصورة: ${t(block.alt)}`
                    : `Zoom image: ${t(block.alt)}`
                }
              >
                <img
                  src={block.src}
                  alt={t(block.alt)}
                  loading="lazy"
                  className="mx-auto max-h-96 w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                />
                <span className="no-print absolute bottom-2.5 end-2.5 inline-flex items-center gap-1 rounded-lg border border-shrimp-border bg-shrimp-surface/90 px-2.5 py-1 text-xs font-semibold text-shrimp-ink shadow-sm backdrop-blur-sm">
                  <Maximize2 className="h-3.5 w-3.5 text-shrimp-primary" />
                  <span>{lang === 'ar' ? 'تكبير' : 'Zoom'}</span>
                </span>
              </button>
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-shrimp-muted sm:text-sm">
              <span>
                <RichText text={t(block.caption)} />
              </span>
              {block.examTag && <ExamBadge tag={block.examTag} source={block.examSource} />}
            </figcaption>
          </figure>

          {lightboxOpen && (
            <div
              className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
              onClick={() => setLightboxOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-label={t(block.alt)}
            >
              <div
                className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-shrimp-border bg-shrimp-surface p-3 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="absolute end-3 top-3 z-10 rounded-full border border-shrimp-border bg-shrimp-surface/95 p-2 text-shrimp-ink shadow hover:text-shrimp-primary"
                  aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
                >
                  <X className="h-4 w-4" />
                </button>
                <img
                  src={block.src}
                  alt={t(block.alt)}
                  className="max-h-[78vh] w-auto rounded-xl object-contain"
                />
                <p className="mt-2.5 px-2 text-center text-sm font-semibold text-shrimp-ink">
                  <RichText text={t(block.caption)} />
                </p>
              </div>
            </div>
          )}
        </>
      );
    }

    case 'callout': {
      const variantConfig = {
        'repeated-exam': {
          border: 'border-shrimp-badgeBorder',
          bg: 'bg-shrimp-badgeBg/75',
          iconBg: 'bg-shrimp-primary text-white',
          titleColor: 'text-shrimp-badgeText',
          Icon: Flame,
          label: { en: 'Repeated on Exam', ar: 'متكرر في الامتحانات' },
        },
        'on-exam': {
          border: 'border-shrimp-secondary',
          bg: 'bg-shrimp-callout',
          iconBg: 'bg-shrimp-secondary text-white',
          titleColor: 'text-shrimp-primary',
          Icon: FileText,
          label: { en: 'Appeared on Exam', ar: 'جاء في الامتحان' },
        },
        'exam-trap': {
          border: 'border-amber-500/70',
          bg: 'bg-amber-500/10',
          iconBg: 'bg-amber-500 text-white',
          titleColor: 'text-amber-700 dark:text-amber-300',
          Icon: AlertTriangle,
          label: { en: 'Common Exam Trap', ar: 'فخ امتحان شائع' },
        },
        tip: {
          border: 'border-shrimp-border',
          bg: 'bg-shrimp-callout/70',
          iconBg: 'bg-shrimp-tertiary text-[#241411]',
          titleColor: 'text-shrimp-ink',
          Icon: Lightbulb,
          label: { en: 'Shrimp Pro Tip', ar: 'نصيحة شنب الجمبري' },
        },
      }[block.variant];

      const Icon = variantConfig.Icon;

      return (
        <div
          className={`print-break-avoid my-5 rounded-2xl border-2 ${variantConfig.border} ${variantConfig.bg} p-4 shadow-sm sm:p-5`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${variantConfig.iconBg}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <span
                  className={`text-xs font-extrabold uppercase tracking-wider ${variantConfig.titleColor}`}
                >
                  {lang === 'ar' ? variantConfig.label.ar : variantConfig.label.en}
                </span>
                {block.examSource && (
                  <span
                    dir="ltr"
                    className="rounded-full border border-shrimp-border bg-shrimp-surface px-2 py-0.5 text-[11px] font-bold text-shrimp-muted"
                  >
                    {block.examSource}
                  </span>
                )}
              </div>
              <h4 className="text-base font-extrabold text-shrimp-ink">
                <RichText text={t(block.title)} />
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-shrimp-ink/90 sm:text-[15px]">
                <RichText text={t(block.body)} />
              </p>
              {block.items && block.items.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {block.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm leading-relaxed text-shrimp-ink/95"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-shrimp-primary"
                      />
                      <span>
                        <RichText text={t(item)} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      );
    }
  }
};
