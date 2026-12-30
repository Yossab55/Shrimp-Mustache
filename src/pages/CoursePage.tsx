import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Clock,
  ExternalLink,
  FileText,
  Flame,
  Layers,
  List,
  Printer,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCourseBySlug } from '../data/courses';
import { FilterMode } from '../types/course';
import { BlockRenderer, matchesFilter } from '../components/BlockRenderer';
import { EncouragementBanner } from '../components/EncouragementBanner';

export const CoursePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, isRtl } = useApp();
  const course = getCourseBySlug(slug);

  const [filter, setFilter] = useState<FilterMode>('all');
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const desktopTocButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const desktopTocNavRef = useRef<HTMLElement | null>(null);

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  // Reset filter & scroll to top when switching course
  useEffect(() => {
    setFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const filteredSections = useMemo(() => {
    if (!course) return [];
    return course.sections
      .map((sec) => ({
        ...sec,
        visibleBlocks: sec.blocks.filter((b) => matchesFilter(b, filter)),
      }))
      .filter((sec) => sec.visibleBlocks.length > 0);
  }, [course, filter]);

  const stats = useMemo(() => {
    if (!course) return { totalMinutes: 0, repeatedCount: 0, formulaCount: 0 };
    let totalMinutes = 0;
    let repeatedCount = 0;
    let formulaCount = 0;
    for (const sec of course.sections) {
      totalMinutes += sec.estimatedReadMinutes;
      for (const b of sec.blocks) {
        if (matchesFilter(b, 'repeated')) repeatedCount += 1;
        if (matchesFilter(b, 'formulas')) formulaCount += 1;
      }
    }
    return { totalMinutes, repeatedCount, formulaCount };
  }, [course]);

  // Highlight active TOC section accurately on scroll (both down & up, any section height)
  useEffect(() => {
    if (filteredSections.length === 0) return;

    let rafId = 0;
    const updateActiveOnScroll = () => {
      rafId = 0;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 48) {
        setActiveSectionId(filteredSections[filteredSections.length - 1].id);
        return;
      }

      // Trigger line right below sticky navbar + sticky cram filter bar
      const triggerY = 185;
      let currentId = filteredSections[0].id;
      for (const sec of filteredSections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentId = sec.id;
        } else {
          break;
        }
      }
      setActiveSectionId((prev) => (prev === currentId ? prev : currentId));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveOnScroll);
      }
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [filteredSections]);

  // Keep active item visible inside the desktop sticky TOC container when scrolling
  useEffect(() => {
    if (!activeSectionId) return;
    const navEl = desktopTocNavRef.current;
    const btnEl = desktopTocButtonRefs.current[activeSectionId];
    if (!navEl || !btnEl) return;

    const navRect = navEl.getBoundingClientRect();
    const btnRect = btnEl.getBoundingClientRect();
    if (btnRect.top < navRect.top + 8 || btnRect.bottom > navRect.bottom - 8) {
      const targetTop =
        navEl.scrollTop +
        (btnRect.top - navRect.top) -
        navEl.clientHeight / 2 +
        btnRect.height / 2;
      navEl.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }
  }, [activeSectionId]);

  if (!course) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-shrimp-border bg-shrimp-surface p-8 shadow-sm">
          <div className="text-4xl" aria-hidden="true">
            🦐
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-shrimp-ink">
            {lang === 'ar' ? 'المادة غير موجودة' : 'Course Not Found'}
          </h1>
          <p className="mt-2 text-sm text-shrimp-muted">
            {lang === 'ar'
              ? 'تأكد من الرابط أو ارجع للصفحة الرئيسية لاختيار المادة.'
              : 'Please check the URL or head back to the homepage to choose a course.'}
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-shrimp-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-shrimp-primary-hover"
          >
            <BackArrow className="h-4 w-4" />
            <span>{lang === 'ar' ? 'العودة للرئيسية' : 'Back to Courses'}</span>
          </Link>
        </div>
      </main>
    );
  }

  const filterButtons: {
    id: FilterMode;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'all',
      label: lang === 'ar' ? 'كل المحتوى' : 'All Content',
      icon: <Layers className="h-3.5 w-3.5" />,
    },
    {
      id: 'repeated',
      label: lang === 'ar' ? '🔥 المتكرر / الأهم فقط' : '🔥 Repeated / Most Likely Only',
      icon: <Flame className="h-3.5 w-3.5" />,
    },
    {
      id: 'exam-questions',
      label: lang === 'ar' ? '📝 أسئلة الامتحانات فقط' : '📝 Exam Questions Only',
      icon: <FileText className="h-3.5 w-3.5" />,
    },
    {
      id: 'formulas',
      label: lang === 'ar' ? '🧮 القوانين والملخص السريع' : '🧮 Formulas & Cheat Sheet',
      icon: <Calculator className="h-3.5 w-3.5" />,
    },
  ];

  const handlePrint = () => {
    window.print();
  };

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileTocOpen(false);
    }
  };

  const renderTocList = (isDesktop: boolean) => (
    <nav
      ref={isDesktop ? desktopTocNavRef : undefined}
      aria-label={lang === 'ar' ? 'فهرس المادة' : 'Table of Contents'}
      className={
        isDesktop
          ? 'space-y-1.5 overflow-y-auto pe-1'
          : 'space-y-1.5'
      }
    >
      {course.sections.map((sec) => {
        const isVisibleInFilter = filteredSections.some((s) => s.id === sec.id);
        const isActive = activeSectionId === sec.id;
        return (
          <button
            key={sec.id}
            ref={
              isDesktop
                ? (el) => {
                    desktopTocButtonRefs.current[sec.id] = el;
                  }
                : undefined
            }
            type="button"
            disabled={!isVisibleInFilter}
            onClick={() => scrollToSection(sec.id)}
            aria-current={isActive ? 'location' : undefined}
            className={`w-full rounded-xl px-3 py-2 text-start text-xs transition-all ${
              !isVisibleInFilter
                ? 'cursor-not-allowed opacity-40'
                : isActive
                  ? 'border border-shrimp-primary/60 bg-shrimp-badgeBg font-bold text-shrimp-badgeText shadow-sm'
                  : 'text-shrimp-muted hover:bg-shrimp-callout hover:text-shrimp-ink'
            }`}
          >
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-shrimp-primary">
              {t(sec.numberLabel)}
            </div>
            <div className="mt-0.5 line-clamp-2 font-semibold">{t(sec.title)}</div>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* Top Breadcrumb + Mobile TOC Trigger */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-shrimp-border bg-shrimp-surface px-3 py-1.5 text-xs font-bold text-shrimp-ink transition-colors hover:border-shrimp-primary hover:text-shrimp-primary"
        >
          <BackArrow className="h-3.5 w-3.5" />
          <span>{lang === 'ar' ? 'كل المواد' : 'All Courses'}</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileTocOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-shrimp-border bg-shrimp-surface px-3 py-1.5 text-xs font-bold text-shrimp-ink shadow-sm hover:border-shrimp-primary lg:hidden"
        >
          <List className="h-4 w-4 text-shrimp-primary" />
          <span>{lang === 'ar' ? 'فهرس المحاضرات' : 'Course Contents'}</span>
        </button>
      </div>

      {/* Course Hero Header */}
      <section className="print-card rounded-3xl border border-shrimp-border bg-gradient-to-br from-shrimp-surface via-shrimp-bg to-shrimp-callout p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-2xl" aria-hidden="true">
                {course.accentEmoji}
              </span>
              <span
                dir="ltr"
                className="rounded-lg border border-shrimp-border bg-shrimp-surface px-2.5 py-1 font-mono text-xs font-extrabold text-shrimp-primary"
              >
                {course.code}
              </span>
              <span className="rounded-full border border-shrimp-badgeBorder/60 bg-shrimp-badgeBg px-3 py-0.5 text-xs font-bold text-shrimp-badgeText">
                {t(course.pageEstimate)}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-black tracking-tight text-shrimp-ink sm:text-4xl">
              {t(course.title)}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-shrimp-muted sm:text-base">
              {t(course.shortDescription)}
            </p>

            {/* Metadata Grid */}
            <div className="mt-5 grid gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-2 rounded-xl border border-shrimp-border bg-shrimp-surface/90 px-3 py-2">
                <UserCheck className="h-4 w-4 shrink-0 text-shrimp-primary" />
                <div>
                  <div className="text-[10px] font-bold uppercase text-shrimp-muted">
                    {lang === 'ar' ? 'المحاضر' : 'Instructor'}
                  </div>
                  <div className="font-bold text-shrimp-ink">{t(course.lecturer)}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-shrimp-border bg-shrimp-surface/90 px-3 py-2">
                <BookOpen className="h-4 w-4 shrink-0 text-shrimp-primary" />
                <div>
                  <div className="text-[10px] font-bold uppercase text-shrimp-muted">
                    {lang === 'ar' ? 'عدد المحاضرات' : 'Lectures'}
                  </div>
                  <div className="font-bold text-shrimp-ink">
                    {course.lectureCount}{' '}
                    {lang === 'ar' ? 'محاضرات' : 'Lectures'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-shrimp-border bg-shrimp-surface/90 px-3 py-2">
                <FileText className="h-4 w-4 shrink-0 text-shrimp-primary" />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase text-shrimp-muted">
                    {lang === 'ar' ? 'تغطية الامتحان' : 'Exam Coverage'}
                  </div>
                  <div className="truncate font-bold text-shrimp-ink">
                    {t(course.examCoverage)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-shrimp-border bg-shrimp-surface/90 px-3 py-2">
                <Clock className="h-4 w-4 shrink-0 text-shrimp-primary" />
                <div>
                  <div className="text-[10px] font-bold uppercase text-shrimp-muted">
                    {lang === 'ar' ? 'إحصائيات المذاكرة' : 'Study Stats'}
                  </div>
                  <div className="font-bold text-shrimp-ink">
                    ~{stats.totalMinutes} {lang === 'ar' ? 'د' : 'min'} ·{' '}
                    {stats.repeatedCount} 🔥 · {stats.formulaCount} 🧮
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Print / Save PDF Button */}
          <div className="no-print shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-shrimp-primary bg-shrimp-primary px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-shrimp-primary-hover md:w-auto"
            >
              <Printer className="h-4 w-4" />
              <span>{lang === 'ar' ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Cram Filter Bar */}
      <div className="no-print sticky top-[68px] z-30 my-6 rounded-2xl border border-shrimp-border bg-shrimp-surface/95 p-2.5 shadow-sm backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2">
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                  active
                    ? 'bg-shrimp-primary text-white shadow-sm'
                    : 'bg-shrimp-bg text-shrimp-muted hover:bg-shrimp-callout hover:text-shrimp-ink'
                }`}
                aria-pressed={active}
              >
                {btn.icon}
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content + Sticky Sidebar Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
        {/* Desktop Sticky Sidebar TOC */}
        <aside className="no-print hidden lg:block">
          <div className="sticky top-36 flex max-h-[calc(100vh-10rem)] flex-col rounded-2xl border border-shrimp-border bg-shrimp-surface p-4 shadow-sm">
            <div className="mb-3 flex shrink-0 items-center gap-2 border-b border-shrimp-border pb-2.5">
              <List className="h-4 w-4 text-shrimp-primary" />
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-shrimp-ink">
                {lang === 'ar' ? 'محتويات المادة' : 'Table of Contents'}
              </h2>
            </div>
            {renderTocList(true)}
          </div>
        </aside>

        {/* Course Sections */}
        <main className="print-full-width min-w-0">
          {filteredSections.length === 0 ? (
            <div className="rounded-2xl border border-shrimp-border bg-shrimp-surface p-8 text-center">
              <p className="text-base font-bold text-shrimp-ink">
                {lang === 'ar'
                  ? 'لا توجد عناصر مطابقة لهذا الفلتر في هذه المادة.'
                  : 'No items match this filter in this course yet.'}
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-4 rounded-xl bg-shrimp-primary px-4 py-2 text-xs font-bold text-white hover:bg-shrimp-primary-hover"
              >
                {lang === 'ar' ? 'عرض كل المحتوى' : 'Show All Content'}
              </button>
            </div>
          ) : (
            filteredSections.map((section, idx) => (
              <React.Fragment key={section.id}>
                <section
                  id={section.id}
                  className="print-card scroll-mt-36 rounded-3xl border border-shrimp-border bg-shrimp-surface p-5 shadow-sm sm:p-8"
                >
                  <header className="mb-5 border-b border-shrimp-border pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-shrimp-badgeBorder/60 bg-shrimp-badgeBg px-3 py-0.5 text-xs font-extrabold text-shrimp-badgeText">
                        {t(section.numberLabel)}
                      </span>
                      <span className="text-xs font-semibold text-shrimp-muted">
                        ⏱ {section.estimatedReadMinutes}{' '}
                        {lang === 'ar' ? 'دقيقة قراءة' : 'min read'}
                      </span>
                    </div>
                    <h2 className="mt-2.5 text-xl font-black text-shrimp-ink sm:text-2xl">
                      {t(section.title)}
                    </h2>
                    {section.subtitle && (
                      <p className="mt-1 text-sm text-shrimp-muted">{t(section.subtitle)}</p>
                    )}
                  </header>

                  <div>
                    {section.visibleBlocks.map((block, bIdx) => (
                      <BlockRenderer key={bIdx} block={block} filter={filter} />
                    ))}
                  </div>
                </section>

                {/* Encouragement Banner between EVERY lecture/section */}
                <EncouragementBanner
                  index={idx}
                  completedSectionLabel={section.numberLabel}
                />
              </React.Fragment>
            ))
          )}

          {/* End-of-Course Practice Exams Link + Shrimp Wishes */}
          <section className="print-card mt-8 space-y-5">
            <div className="rounded-3xl border border-shrimp-primary/40 bg-gradient-to-br from-shrimp-surface via-shrimp-callout to-shrimp-badgeBg/70 p-6 shadow-sm sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-shrimp-badgeBorder bg-shrimp-badgeBg px-3 py-0.5 text-xs font-extrabold text-shrimp-badgeText">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {lang === 'ar' ? 'اختبر نفسك عملياً' : 'Test Yourself on Real Exams'}
                    </span>
                  </span>
                  <h3 className="mt-2.5 text-xl font-black text-shrimp-ink sm:text-2xl">
                    {lang === 'ar'
                      ? 'جاهز تحل امتحانات على المادة؟ 🦐📝'
                      : 'Ready to Solve Course Exams? 🦐📝'}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-shrimp-muted">
                    {lang === 'ar'
                      ? 'ادخل على منصة حل الامتحانات التفاعلية الخاصة بموادنا وطبّق اللي ذاكرته دلوقتي:'
                      : 'Head over to our interactive exam-solving platform to practice real exam questions for this course:'}
                  </p>
                </div>

                <a
                  href="https://run-project-three.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-shrimp-primary px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-shrimp-primary-hover"
                >
                  <span>
                    {lang === 'ar' ? 'حل امتحانات المادة الآن' : 'Solve Exams on Practice App'}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-3 text-xs font-mono text-shrimp-muted" dir="ltr">
                🔗{' '}
                <a
                  href="https://run-project-three.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-shrimp-primary"
                >
                  https://run-project-three.vercel.app
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-shrimp-border bg-shrimp-surface p-6 text-center shadow-sm sm:p-8">
              <div className="text-3xl" aria-hidden="true">
                🦐✨🎓
              </div>
              <p
                dir="rtl"
                className="font-arabic-display mt-3 text-xl font-black text-shrimp-primary sm:text-2xl"
              >
                تمنياتي شنب الجمبري بالنجاح والتفوق ليك يا عزيزي/عزيزتي
              </p>
              {lang === 'en' && (
                <p className="mt-2 text-sm font-semibold text-shrimp-muted">
                  Wishing you success and excellence from Shrimp&rsquo;s Mustache!
                </p>
              )}
            </div>
          </section>
        </main>
      </div>

      {/* Mobile TOC Drawer */}
      {mobileTocOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileTocOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="h-full w-80 max-w-[85vw] overflow-y-auto border-e border-shrimp-border bg-shrimp-surface p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-shrimp-border pb-3">
              <h2 className="text-sm font-extrabold text-shrimp-ink">
                {lang === 'ar' ? 'فهرس المحاضرات' : 'Table of Contents'}
              </h2>
              <button
                type="button"
                onClick={() => setMobileTocOpen(false)}
                className="rounded-lg p-1.5 text-shrimp-muted hover:bg-shrimp-callout hover:text-shrimp-ink"
                aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderTocList(false)}
          </div>
        </div>
      )}
    </div>
  );
};
