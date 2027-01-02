import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { UserProfile, Lesson, DayActivity } from '../types';
import { speakBisaya } from '../utils/audio';
import { sounds } from '../utils/soundEffects';
import { LearnerActivityMonth } from '../services/activityService';

// Modular Dashboard Subcomponents
// import { QuickPracticeRow } from './dashboard/QuickPracticeRow';
import { Watch } from 'lucide-react';
import { ProgressSnapshot } from './dashboard/ProgressSnapshot';
// import { LiveTranslationCard } from './dashboard/LiveTranslationCard';

interface HomeScreenProps {
  profile: UserProfile;
  weeklyActivity?: DayActivity[];
  monthActivity?: LearnerActivityMonth;
  nextLesson: Lesson;
  onStartLesson: (lesson: Lesson) => void;
  onOpenSulti: (prefillPrompt?: string) => void;
  onOpenSultiChat?: () => void;
  onOpenTextTranslator?: () => void;
  onOpenWords?: () => void;
  onOpenVoiceAgent?: () => void;
  onOpenWearableControlCenter?: () => void;
  onOpenLiveTranslation: () => void;
  onOpenScanner?: () => void;
  onOpenDialectMap?: () => void;
  onGoToLearn: () => void;
  onGoToProfile?: () => void;
  onUseStreakFreeze?: () => void;
  onOpenDialectModal?: () => void;
  onAwardReward?: (xp: number, gems: number, speechScore: number) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  onOpenSulti,
  onOpenSultiChat,
  onOpenTextTranslator,
  onOpenWords,
  onOpenVoiceAgent,
  onOpenWearableControlCenter,
  onOpenLiveTranslation,
  onOpenScanner,
  onOpenDialectMap,
  onGoToLearn,
  onGoToProfile,
}) => {
  const [isPlayingExpression, setIsPlayingExpression] = useState(false);
  const [isWearableDimmed, setIsWearableDimmed] = useState(false);
const wearableTimerRef = useRef<number | null>(null);

useEffect(() => {
  const handleScroll = () => {
    setIsWearableDimmed(true);
    if (wearableTimerRef.current) {
      window.clearTimeout(wearableTimerRef.current);
    }
    wearableTimerRef.current = window.setTimeout(() => {
      setIsWearableDimmed(false);
    }, 3000);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => {
    window.removeEventListener('scroll', handleScroll);
    if (wearableTimerRef.current) {
      window.clearTimeout(wearableTimerRef.current);
    }
  };
}, []);

    const handlePlayExpression = async () => {
    setIsPlayingExpression(true);
    sounds.playTap();
    await speakBisaya('Kaya ra na nimo! Ayaw kaluya.');
    setIsPlayingExpression(false);
  };

  return (
    <div className="pb-[calc(var(--nav-height)+env(safe-area-inset-bottom))] max-w-[480px] mx-auto relative select-none">
      {/* ZONE 3: REAL-WORLD COMMUNICATION */}
      {/* <LiveTranslationCard onStart={onOpenLiveTranslation} /> */}

      {/* ZONE 4: QUICK PRACTICE ROW */}
      {/*<QuickPracticeRow
        onStartTranslator={() => (onOpenTextTranslator ? onOpenTextTranslator() : onOpenSulti())}
        onStartVocabulary={() => (onOpenWords ? onOpenWords() : onGoToLearn())}
        onStartChat={() => (onOpenSultiChat ? onOpenSultiChat() : onOpenSulti())}
        onStartVoice={onOpenVoiceAgent}
      />*/}

      {/* FLOATING WEARABLE IoT CONTROL CENTER BUTTON */}
      {onOpenWearableControlCenter && (
        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            onOpenWearableControlCenter();
          }}
          title="Wearable Control Center"
          aria-label="Open Wearable Control Center"
          className={`fixed bottom-[calc(var(--nav-height)+env(safe-area-inset-bottom)+16px)] right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg transition-all hover:bg-teal-700 active:scale-95 dark:bg-teal-500 transition-opacity duration-300 ${isWearableDimmed ? 'opacity-25' : 'opacity-100'}`}
        >
          <Watch className="h-5 w-5" />
        </button>
      )}

      {/* ZONE 5: PROGRESS SNAPSHOT */}
      <ProgressSnapshot
        speechAccuracy={profile.speechScoreAverage}
        vocabularyCount={profile.vocabularyMastered}
        lessonsCompleted={profile.completedLessons.length}
        totalLessons={20}
        xp={profile.xp}
        onViewProgress={() => onGoToProfile?.()}
      />

      {/* CULTURAL EXPRESSION OF THE DAY — soft teal/mint card (matches Progress & Scanner) */}
      <div className="pt-5">
        <div className="relative overflow-hidden rounded-none sm:rounded-2xl border-x-0 sm:border-x border-teal-200/70 dark:border-teal-500/20 bg-gradient-to-br from-teal-50/90 via-white to-cyan-50/60 dark:from-teal-950/30 dark:via-elevated dark:to-cyan-950/20 px-4 min-[360px]:px-5 py-4 shadow-2xs space-y-3">
          <div
            className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-teal-400/10 blur-2xl"
            aria-hidden
          />

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span className="font-display font-black text-stone-900 dark:text-white text-xs truncate">
                Bisaya Expression of the Day
              </span>
            </div>
            <button
              onClick={handlePlayExpression}
              disabled={isPlayingExpression}
              className={`p-1.5 rounded-xl min-h-[36px] min-w-[36px] flex items-center justify-center ${
                isPlayingExpression
                  ? 'bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 animate-pulse'
                  : 'bg-white/80 dark:bg-white/10 border border-teal-200/80 dark:border-teal-400/30'
              }`}
              title="Listen to native audio"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div className="relative z-10 space-y-0.5">
            <div className="text-xs font-black text-stone-900 dark:text-white font-display">
              "Kaya ra na nimo! Ayaw kaluya."
            </div>
            <div className="text-[11px] text-stone-500 dark:text-stone-400 italic">
              "You can do it! Don't lose heart."
            </div>
            <p className="text-[10px] text-stone-500 dark:text-stone-400 leading-relaxed pt-1">
              <span className="font-bold text-teal-700 dark:text-teal-300">
                Cultural Etiquette:
              </span>{' '}
              Warm encouragement common before tests and challenges in Mindanao and Central Visayas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
