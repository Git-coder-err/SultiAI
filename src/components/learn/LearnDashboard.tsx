import React from 'react';
import { Map, ArrowRight, Award } from 'lucide-react';
import { LearnerCertificateState } from '../../types';
import { CourseData, COURSES } from '../../data/coursesData';
import { sounds } from '../../utils/soundEffects';
import { LearningLanguageSelector } from '../shared/LearningLanguageSelector';
import { useLearningLanguage } from '../../hooks/useLearningLanguage';

interface LearnDashboardProps {
  courses?: CourseData[];
  onSelectCourse: (course: CourseData) => void;
  certificate?: LearnerCertificateState | null;
  onOpenCertificateModal?: () => void;
}

/**
 * Curriculum Hub — courses, roadmaps, tutor support, and earned certificates.
 * Language Journey content and the 13 Learning Tools live in their own tabs.
 */
export const LearnDashboard: React.FC<LearnDashboardProps> = ({
  courses = COURSES,
  onSelectCourse,
  certificate = null,
  onOpenCertificateModal,
}) => {
  // Shared learning-language selection (same state as Sulti AI + Language Journey)
  const [courseCategoryFilter, setCourseCategoryFilter] = useLearningLanguage();

  // Filter courses by selected language category
  const filteredCourses = courses.filter(
    (course) => course.languageCategory === courseCategoryFilter
  );

  // Certificate is shown only for the language that legitimately earned it.
  const certificateReady = Boolean(
    certificate &&
    (certificate.eligible || certificate.code) &&
    certificate.language === courseCategoryFilter
  );

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
    {/* ========================================================================= */}
      {/* TOPICS INTRO & LANGUAGE SELECTOR (bottom of content)                      */}
      {/* ========================================================================= */}
      <div>
        <div className="rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 p-4 text-white shadow-sm space-y-3">
          {/* Section Header */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-white/20 text-white backdrop-blur-sm">
                <Map className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-display font-black uppercase tracking-wider text-white">
                  <span>Topics</span>
                </h2>
                <p className="text-[10.5px] text-white/85 font-medium">
                  Choose your learning language and explore step-by-step milestone roadmaps
                </p>
              </div>
            </div>
          </div>

          {/* Shared Learning Language Selector */}
          <LearningLanguageSelector
            value={courseCategoryFilter}
            onChange={setCourseCategoryFilter}
          />
        </div>
      </div>
      {/* ========================================================================= */}
      {/* 1. COURSES & ROADMAPS                                                     */}
      {/* ========================================================================= */}
      <div className="space-y-3.5">
        {/* Dynamic Categorized Course Cards with Rich Roadmap Previews */}
        <div className="space-y-3">
          {filteredCourses.map((courseItem, index) => {
            const flag =
              courseItem.languageCategory === 'filipino'
                ? 'PH'
                : courseItem.languageCategory === 'english'
                ? 'US'
                : 'PH';

            const tileColors = [
              'from-teal-500 to-teal-700',
              'from-orange-500 to-amber-600',
              'from-indigo-500 to-violet-700',
              'from-sky-500 to-blue-700',
              'from-emerald-500 to-green-700',
              'from-rose-500 to-pink-700',
            ];
            const colorClass = tileColors[index % tileColors.length];

            return (
              <div
                key={courseItem.id}
                onClick={() => {
                  sounds.playTap();
                  onSelectCourse(courseItem);
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br ${colorClass} p-4 sm:p-5 text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98] space-y-3`}
              >
                {/* Accent glow corner */}
                <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full bg-white/10 -translate-y-8 translate-x-8" />

                {/* Card Title Row */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-white/20 px-1.5 py-0.5 text-[10px] font-bold">
                        {flag}
                      </span>
                      <h3 className="font-display text-sm font-black leading-tight sm:text-base">
                        {courseItem.title}
                      </h3>
                      <span className="rounded-md bg-white/20 px-2 py-0.5 font-mono text-[9px] font-black uppercase">
                        {courseItem.level}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-white/90">
                      {courseItem.subtitle}
                    </p>
                    <p className="text-[11px] leading-relaxed text-white/80">
                      {courseItem.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end">
                    <span className="font-mono text-sm font-black">
                      {courseItem.progressPercent}%
                    </span>
                    <span className="mt-0.5 font-mono text-[9px] text-white/80">
                      {courseItem.completedLessonsCount}/{courseItem.totalLessons} lessons
                    </span>
                  </div>
                </div>

                {/* Roadmap Milestone Steps Ribbon */}
                {courseItem.roadmapSteps && courseItem.roadmapSteps.length > 0 && (
                  <div className="relative z-10 space-y-2 rounded-xl bg-white/15 p-2.5 backdrop-blur-sm">
                    <div className="flex items-center justify-between font-mono text-[10px] text-white/90">
                      <span>Curriculum Roadmap</span>
                      <span className="font-bold">
                        {courseItem.roadmapSteps.length} Milestones
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 py-0.5">
                      {courseItem.roadmapSteps.slice(0, 5).map((step, idx) => (
                        <div
                          key={step.id}
                          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-white/20 px-2 py-1 text-[10px] font-semibold"
                        >
                          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[9px] font-black text-stone-900">
                            {idx + 1}
                          </span>
                          <span className="max-w-[90px] truncate">{step.title}</span>
                        </div>
                      ))}
                      {courseItem.roadmapSteps.length > 5 && (
                        <span className="px-1 font-mono text-[10px] font-bold text-white/85">
                          +{courseItem.roadmapSteps.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Progress Bar & Open Roadmap Button */}
                <div className="relative z-10 space-y-2">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/25">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-700"
                      style={{ width: `${courseItem.progressPercent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between font-mono text-[11px] text-white/90">
                    <span>
                      {courseItem.totalLessons} Lessons · {courseItem.estimatedHours}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        sounds.playTap();
                        onSelectCourse(courseItem);
                      }}
                      className="flex items-center gap-1 rounded-xl bg-white/20 px-3 py-1.5 font-sans text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/30"
                    >
                      <span>Explore Roadmap</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredCourses.length === 0 && (
            <div className="p-8 rounded-3xl bg-white dark:bg-elevated border border-dashed border-stone-300 dark:border-white/15 text-center space-y-1.5">
              <p className="text-2xl">📚</p>
              <p className="font-display font-black text-sm text-stone-900 dark:text-white">
                No courses available yet
              </p>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                Courses for this language are being prepared.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. EARNED CERTIFICATE (ONLY WHEN LEGITIMATE)                              */}
      {/* ========================================================================= */}
      {certificateReady && (
        <div className="p-4 bg-white dark:bg-elevated rounded-3xl border border-amber-200/80 dark:border-amber-500/30 shadow-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-300 border border-amber-200 dark:border-amber-600/30 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <span className="text-[9px] font-mono font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                {certificate?.code ? 'Verified Certificate' : 'Certificate Ready'}
              </span>
              <p className="font-display font-black text-xs text-stone-900 dark:text-white truncate">
                {certificate?.completedChallenges || 0} / {certificate?.totalChallenges || 0}{' '}
                challenges verified
              </p>
            </div>
          </div>

          {onOpenCertificateModal && (
            <button
              onClick={() => {
                sounds.playTap();
                onOpenCertificateModal();
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-white font-bold text-[11px] shrink-0 cursor-pointer active:scale-95 transition-all"
            >
              {certificate?.code ? 'View' : 'Claim'}
            </button>
          )}
        </div>
      )}

      
    </div>
  );
};
