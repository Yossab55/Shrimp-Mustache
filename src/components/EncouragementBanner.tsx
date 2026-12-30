import React from 'react';
import { Sparkles, Flame } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LocalizedText } from '../types/course';

interface MotivationPhrase {
  ar: string;
  en: string;
  sub: LocalizedText;
}

const PHRASES: MotivationPhrase[] = [
  {
    ar: 'عاش وكمل يا بطل، هانت فاضل تكة!',
    en: 'Keep pushing, champ — you are almost there!',
    sub: {
      en: 'One more section down. Grab a sip of water and crush the next one.',
      ar: 'محاضرة كمان في الجيب! خد نفس عميق وادخل على اللي بعدها.',
    },
  },
  {
    ar: 'يلا يا وحش، إنت قدها وقدود — كمل اللي بعده!',
    en: 'Let’s go beast mode — you’ve totally got this!',
    sub: {
      en: 'Your future self on exam morning will thank you for every page here.',
      ar: 'شكلك يوم الامتحان وانت بتحل بسلاسة هيعوضك عن كل ثانية تعب.',
    },
  },
  {
    ar: 'بطل! خلصت حتة تقيلة، خد نفس وكمل المشوار!',
    en: 'Hero! You just conquered a heavy chunk — keep rolling!',
    sub: {
      en: 'Focus on the 🔥 Repeated Exam badges if you are short on time.',
      ar: 'لو الوقت ضيق، ركّز على علامات 🔥 متكرر في الامتحانات في الجزء الجاي.',
    },
  },
  {
    ar: 'خطوة كمان وتبقى جاهز تفرم الامتحان!',
    en: 'One more step and you’ll shred that ruthless exam!',
    sub: {
      en: 'Consistency beats cramming. Keep the shrimp mustache proud!',
      ar: 'الثبات يكسب! خلّي شنب الجمبري مرفوع في اللجنة.',
    },
  },
  {
    ar: 'جامد أوي! فاضل تكة وتقفل المادة دي!',
    en: 'Absolute legend! Just a tiny push to ace this subject!',
    sub: {
      en: 'Check the worked exam problems next to lock in the formulas.',
      ar: 'راجع المسائل المحلولة والقوانين عشان تقفّل الدرجة النهائية.',
    },
  },
];

interface EncouragementBannerProps {
  index: number;
  completedSectionLabel: LocalizedText;
}

export const EncouragementBanner: React.FC<EncouragementBannerProps> = ({
  index,
  completedSectionLabel,
}) => {
  const { lang, t } = useApp();
  const phrase = PHRASES[index % PHRASES.length];

  return (
    <aside
      aria-label={lang === 'ar' ? 'رسالة تشجيعية' : 'Study milestone encouragement'}
      className="no-print my-8 overflow-hidden rounded-2xl border border-shrimp-badgeBorder/60 bg-gradient-to-r from-shrimp-callout via-shrimp-surface to-shrimp-badgeBg/70 p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-shrimp-primary text-white shadow-sm">
            <span className="text-xl" aria-hidden="true">
              🦐
            </span>
          </div>
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-shrimp-badgeBg px-2.5 py-0.5 text-[11px] font-bold text-shrimp-badgeText border border-shrimp-badgeBorder/50">
                <Sparkles className="h-3 w-3" />
                {lang === 'ar'
                  ? `أنجزت: ${t(completedSectionLabel)}`
                  : `Completed: ${t(completedSectionLabel)}`}
              </span>
            </div>
            <p className="font-arabic-display text-base font-extrabold text-shrimp-ink sm:text-lg">
              {lang === 'ar' ? phrase.ar : phrase.en}
            </p>
            <p className="mt-0.5 text-xs font-medium text-shrimp-muted sm:text-sm">
              {lang === 'ar' ? phrase.sub.ar : `${phrase.ar} — ${phrase.sub.en}`}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-shrimp-border bg-shrimp-surface/90 px-3 py-1.5 text-xs font-bold text-shrimp-primary sm:self-center">
          <Flame className="h-4 w-4" />
          <span>{lang === 'ar' ? 'يلا عاللي بعده' : 'Next Up'}</span>
        </div>
      </div>
    </aside>
  );
};
