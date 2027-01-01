import React from 'react';
import { ChevronRight, Mic, BookOpen, CheckCircle, Zap } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface ProgressSnapshotProps {
  speechAccuracy: number;
  vocabularyCount: number;
  lessonsCompleted: number;
  totalLessons?: number;
  xp: number;
  onViewProgress: () => void;
}

export const ProgressSnapshot: React.FC<ProgressSnapshotProps> = ({
  speechAccuracy,
  vocabularyCount,
  lessonsCompleted,
  totalLessons = 20,
  xp,
  onViewProgress,
}) => {
  const lessonRatio = Math.min(1, lessonsCompleted / Math.max(1, totalLessons));
  const vocabRatio = Math.min(1, vocabularyCount / 60);
  const xpRatio = Math.min(1, xp / 1000);

  const handleClick = () => {
    sounds.playTap();
    onViewProgress();
  };

  return (
    <div className="py-4 space-y-3">
      {/* Header row */}
      <div className="flex items-center justify-between px-1">
        <span className="font-display text-sm font-extrabold tracking-tight text-stone-900 dark:text-white">
          Your Progress
        </span>
        <button
          type="button"
          onClick={handleClick}
          className="flex shrink-0 items-center gap-1 rounded-full bg-teal-600 px-3 py-1 text-[11px] font-bold text-white shadow-sm transition hover:brightness-105 active:scale-95 dark:bg-teal-500"
        >
          <span>View Analytics</span>
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>

      {/* 2x2 Windows 8–style metric tile grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Tile 1: Speaking Accuracy */}
        <div className="relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 p-4 text-white shadow-sm">
          <Mic className="h-6 w-6 opacity-95" aria-hidden />
          <div className="space-y-1.5">
            <div>
              <div className="font-mono text-2xl font-black leading-none">
                {speechAccuracy}%
              </div>
              <div className="mt-1 text-[11px] font-medium text-white/85">
                Speaking Accuracy
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white transition-all duration-700"
                style={{ width: `${speechAccuracy}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tile 2: Vocabulary Mastered */}
        <div className="relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 p-4 text-white shadow-sm">
          <BookOpen className="h-6 w-6 opacity-95" aria-hidden />
          <div className="space-y-1.5">
            <div>
              <div className="font-mono text-2xl font-black leading-none">
                {vocabularyCount}
              </div>
              <div className="mt-1 text-[11px] font-medium text-white/85">
                Words Mastered
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white transition-all duration-700"
                style={{ width: `${Math.round(vocabRatio * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tile 3: Curriculum Units */}
        <div className="relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 p-4 text-white shadow-sm">
          <CheckCircle className="h-6 w-6 opacity-95" aria-hidden />
          <div className="space-y-1.5">
            <div>
              <div className="font-mono text-2xl font-black leading-none">
                {lessonsCompleted}
                <span className="text-sm font-bold text-white/75">
                  /{totalLessons}
                </span>
              </div>
              <div className="mt-1 text-[11px] font-medium text-white/85">
                Curriculum Units
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white transition-all duration-700"
                style={{ width: `${Math.round(lessonRatio * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tile 4: Total XP Accumulated */}
        <div className="relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 p-4 text-white shadow-sm">
          <Zap className="h-6 w-6 opacity-95" aria-hidden />
          <div className="space-y-1.5">
            <div>
              <div className="font-mono text-2xl font-black leading-none">
                {xp}
                <span className="ml-1 text-xs font-bold text-white/80">XP</span>
              </div>
              <div className="mt-1 text-[11px] font-medium text-white/85">
                Total XP
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white transition-all duration-700"
                style={{ width: `${Math.round(xpRatio * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
