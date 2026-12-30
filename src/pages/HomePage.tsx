import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileCheck2,
  Flame,
  GraduationCap,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/courses';
import { ShrimpMascot } from '../components/ShrimpMascot';

export const HomePage: React.FC = () => {
  const { lang, t, isRtl } = useApp();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-shrimp-border bg-gradient-to-br from-shrimp-surface via-shrimp-bg to-shrimp-callout p-6 shadow-shrimp dark:shadow-shrimp-dark sm:p-10 lg:p-12">
        <div className="flex flex-col items-center gap-7 text-center md:flex-row md:items-center md:text-start">
          {/* Mascot */}
          <div className="relative shrink-0">
            <div className="absolute -inset-2 rounded-full bg-shrimp-primary/15 blur-xl" />
            <ShrimpMascot size={118} className="relative drop-shadow-sm" />
          </div>

          {/* Hero Copy */}
          <div className="min-w-0 flex-1">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-shrimp-badgeBorder/70 bg-shrimp-badgeBg px-3 py-1 text-xs font-extrabold text-shrimp-badgeText">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === 'ar'
                  ? 'كلية الحاسبات والمعلومات — جامعة قناة السويس'
                  : 'Suez Canal University · Computer Science'}
              </span>
            </div>

            {/* Always prominently display main Arabic title */}
            <h1
              dir="rtl"
              className="font-arabic-display text-3xl font-black tracking-tight text-shrimp-ink sm:text-4xl lg:text-5xl"
            >
              شنب الجمبري للإمتحان المفتري
            </h1>

            {lang === 'en' && (
              <p className="mt-1.5 text-sm font-semibold italic text-shrimp-primary sm:text-base">
                &ldquo;The Shrimp&rsquo;s Mustache for the Ruthless Exam&rdquo;
              </p>
            )}

            {/* Subtitle right under the title */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-shrimp-border bg-shrimp-surface px-3.5 py-1.5 text-sm font-extrabold text-shrimp-ink shadow-sm">
                <GraduationCap className="h-4 w-4 text-shrimp-primary" />
                <span>2026-2027 4th year summarize</span>
              </span>
              <span
                dir="rtl"
                className="font-arabic-display inline-flex items-center rounded-xl border border-shrimp-border bg-shrimp-callout px-3.5 py-1.5 text-sm font-bold text-shrimp-muted"
              >
                ملخصات الفرقة الرابعة 2026-2027
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-shrimp-muted sm:text-base">
              {lang === 'ar'
                ? 'ملخصات مركّزة ثنائية اللغة (عربي / إنجليزي) لكل مواد رابعة حاسبات، مع القوانين، المسائل المحلولة من الامتحانات السابقة، وفلاتر سريعة للمراجعة ليلة الامتحان.'
                : 'Bilingual EN/AR exam-first summaries for all 5 fourth-year CS courses — complete with KaTeX formulas, past-exam solutions, trap alerts, and cram filters.'}
            </p>

            {/* Quick Feature Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-shrimp-ink md:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-shrimp-surface px-2.5 py-1.5 border border-shrimp-border">
                <BookOpen className="h-3.5 w-3.5 text-shrimp-primary" />
                {lang === 'ar' ? '٥ مواد كاملة' : '5 Core Courses'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-shrimp-surface px-2.5 py-1.5 border border-shrimp-border">
                <Flame className="h-3.5 w-3.5 text-shrimp-primary" />
                {lang === 'ar' ? 'تمييز أسئلة الامتحانات' : 'Repeated Exam Badges'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-shrimp-surface px-2.5 py-1.5 border border-shrimp-border">
                <FileCheck2 className="h-3.5 w-3.5 text-shrimp-primary" />
                {lang === 'ar' ? 'طباعة وحفظ PDF' : 'Print & Save PDF'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="mt-10 sm:mt-12" aria-labelledby="courses-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="courses-heading"
              className="text-2xl font-extrabold tracking-tight text-shrimp-ink sm:text-3xl"
            >
              {lang === 'ar' ? 'اختر المادة وابدأ المذاكرة 🦐' : 'Choose a Course & Start Shredding 🦐'}
            </h2>
            <p className="mt-1 text-sm text-shrimp-muted">
              {lang === 'ar'
                ? 'كل مادة مقسمة لمحاضرات، مسائل امتحانات محلولة، وملخص قوانين سريع.'
                : 'Each course includes structured lectures, worked past-exam problems, and a formula cheat sheet.'}
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course) => (
            <article
              key={course.slug}
              className="group flex flex-col justify-between rounded-2xl border border-shrimp-border bg-shrimp-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-shrimp-primary/70 hover:shadow-shrimp dark:hover:shadow-shrimp-dark sm:p-6"
            >
              <div>
                {/* Top row: Emoji + Code + Lecture Count */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-shrimp-border bg-shrimp-callout text-xl"
                    >
                      {course.accentEmoji}
                    </span>
                    <span
                      dir="ltr"
                      className="rounded-lg border border-shrimp-border bg-shrimp-bg px-2.5 py-1 font-mono text-xs font-bold text-shrimp-primary"
                    >
                      {course.code}
                    </span>
                  </div>
                  <span className="rounded-full border border-shrimp-badgeBorder/50 bg-shrimp-badgeBg px-2.5 py-0.5 text-xs font-bold text-shrimp-badgeText">
                    {course.lectureCount}{' '}
                    {lang === 'ar' ? 'محاضرات' : 'Lectures'}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-4 text-xl font-extrabold text-shrimp-ink transition-colors group-hover:text-shrimp-primary">
                  {t(course.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-shrimp-muted">
                  {t(course.shortDescription)}
                </p>

                {/* Metadata */}
                <div className="mt-4 space-y-1.5 rounded-xl border border-shrimp-border/80 bg-shrimp-bg/70 p-3 text-xs">
                  <div className="flex items-center gap-2 text-shrimp-ink">
                    <UserCheck className="h-3.5 w-3.5 shrink-0 text-shrimp-primary" />
                    <span className="font-semibold">
                      {lang === 'ar' ? 'المحاضر: ' : 'Lecturer: '}
                    </span>
                    <span className="text-shrimp-muted font-medium">{t(course.lecturer)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-shrimp-ink">
                    <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-shrimp-primary" />
                    <span className="font-semibold">
                      {lang === 'ar' ? 'التغطية: ' : 'Exam Scope: '}
                    </span>
                    <span className="text-shrimp-muted font-medium truncate">
                      {t(course.examCoverage)}
                    </span>
                  </div>
                </div>

                {/* Badges */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {course.badges.map((badge, idx) => (
                    <span
                      key={idx}
                      className="rounded-md border border-shrimp-border bg-shrimp-callout/70 px-2 py-0.5 text-[11px] font-bold text-shrimp-muted"
                    >
                      {t(badge)}
                    </span>
                  ))}
                  <span className="rounded-md border border-shrimp-border bg-shrimp-callout/70 px-2 py-0.5 text-[11px] font-bold text-shrimp-muted">
                    {t(course.pageEstimate)}
                  </span>
                </div>
              </div>

              {/* Action CTA */}
              <div className="mt-5 pt-2">
                <Link
                  to={`/course/${course.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-shrimp-primary px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-shrimp-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-shrimp-primary focus-visible:ring-offset-2"
                >
                  <span>
                    {lang === 'ar' ? 'افتح ملخص المادة' : 'Open Course Summary'}
                  </span>
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-14 border-t border-shrimp-border pt-6 text-center text-xs font-medium text-shrimp-muted">
        <p>
          {lang === 'ar'
            ? 'شنب الجمبري للإمتحان المفتري · ملخصات الفرقة الرابعة 2026-2027 · بالتوفيق يا أبطال 🦐'
            : 'شنب الجمبري للإمتحان المفتري · 2026-2027 4th year summarize · Good luck, champs 🦐'}
        </p>
      </footer>
    </main>
  );
};
