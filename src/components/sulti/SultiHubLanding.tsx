import React, { useMemo } from 'react';
import { BookOpenCheck, Camera, Languages, Map, MessageSquare, Mic } from 'lucide-react';
import { AiConversation, AiVoiceSession, MajorAiLanguage } from '../../types/aiHub';
import { SultiGreetingHeader } from './SultiGreetingHeader';
// import { ExperienceRow, FeaturedExperienceCard } from './ExperienceCard';
import { TutorInterestSection } from '../shared/TutorInterestSection';

interface SultiHubLandingProps {
  userName?: string;
  targetLanguage: MajorAiLanguage;
  onSelectLanguage?: (lang: MajorAiLanguage) => void;
  onNavigateToChat: () => void;
  onNavigateToVoice: () => void;
  onNavigateToTranslation: () => void;
  onNavigateToTextTranslator?: () => void;
  onNavigateToScanner?: () => void;
  onNavigateToDialectMap?: () => void;
  onOpenConversation: (convoId: string) => void;
  onReviewVoiceSession?: (session: AiVoiceSession) => void;
  recentConversations: AiConversation[];
  recentVoiceSessions: AiVoiceSession[];
  onOpenProfile?: () => void;
  /** AI token wallet state + handler for the header strip */
  tokenBalance?: number | null;
  tokenPlan?: string;
  tokenLoading?: boolean;
  onOpenTokenStore?: () => void;
  loadingRecent?: boolean;
}

export const SultiHubLanding: React.FC<SultiHubLandingProps> = ({
  userName = 'Learner',
  targetLanguage,
  onSelectLanguage,
  onNavigateToChat,
  onNavigateToVoice,
  onNavigateToTranslation,
  onNavigateToTextTranslator,
  onNavigateToScanner,
  onNavigateToDialectMap,
  onOpenConversation,
  onReviewVoiceSession,
  recentConversations,
  recentVoiceSessions,
  tokenBalance,
  tokenPlan,
  tokenLoading,
  onOpenTokenStore,
  loadingRecent = false,
}) => {
  // The strip only surfaces real, live counts — Journey now lives in the
  // language selector, so it is never duplicated here.
  const headerStats = useMemo(
    () => [
      { id: 'chats', emoji: '💬', value: recentConversations.length, label: 'Chats' },
      { id: 'voice', emoji: '🎙️', value: recentVoiceSessions.length, label: 'Voice sessions' },
    ],
    [recentConversations.length, recentVoiceSessions.length]
  );

  return (
    <div className="w-full pb-[calc(var(--nav-height)_+_env(safe-area-inset-bottom))]">
      {/* Edge-to-edge hero with a single-row stats strip (incl. AI token balance) */}
      <SultiGreetingHeader
        userName={userName}
        stats={headerStats}
        statsLoading={loadingRecent}
        tokenBalance={tokenBalance}
        tokenPlan={tokenPlan}
        tokenLoading={tokenLoading}
        onOpenTokenStore={onOpenTokenStore}
      />

      <div className="sulti-container space-y-6 pt-5">
        {/* Windows 8–style colorful AI Tools tile grid */}
        <section className="space-y-3" aria-label="AI tools">
          <div className="grid grid-cols-2 gap-3">
            {/* Hero wide tile: Live Translation */}
            <button
              type="button"
              onClick={onNavigateToTranslation}
              className="group col-span-2 relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 p-4 text-left text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <div className="flex items-start justify-between">
                <Languages className="h-7 w-7 opacity-95" aria-hidden />
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                  Live
                </span>
              </div>
              <div>
                <div className="font-display text-base font-extrabold leading-tight">
                  Live Translation
                </div>
                <div className="mt-0.5 text-xs text-white/85">
                  Real-time translation while you talk
                </div>
              </div>
            </button>

            {/* Square tile: Chat Agent */}
            <button
              type="button"
              onClick={onNavigateToChat}
              className="group relative flex min-h-[128px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 p-4 text-left text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <MessageSquare className="h-7 w-7 opacity-95" aria-hidden />
              <div>
                <div className="font-display text-sm font-extrabold leading-tight">
                  Chat Agent
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-white/85">
                  Start chatting
                </div>
              </div>
            </button>

            {/* Square tile: Voice Agent */}
            <button
              type="button"
              onClick={onNavigateToVoice}
              className="group relative flex min-h-[128px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-700 p-4 text-left text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <Mic className="h-7 w-7 opacity-95" aria-hidden />
              <div>
                <div className="font-display text-sm font-extrabold leading-tight">
                  Voice Agent
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-white/85">
                  Speak &amp; get feedback
                </div>
              </div>
            </button>

            {/* Square tile: Text Translator */}
            {onNavigateToTextTranslator && (
              <button
                type="button"
                onClick={onNavigateToTextTranslator}
                className="group relative flex min-h-[128px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 p-4 text-left text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
              >
                <BookOpenCheck className="h-7 w-7 opacity-95" aria-hidden />
                <div>
                  <div className="font-display text-sm font-extrabold leading-tight">
                    Text Translator
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-white/85">
                    Words, phrases &amp; audio
                  </div>
                </div>
              </button>
            )}

            {/* Square tile: Scan & Translate */}
            {onNavigateToScanner && (
              <button
                type="button"
                onClick={onNavigateToScanner}
                className="group relative flex min-h-[128px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-rose-500 to-pink-700 p-4 text-left text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
              >
                <Camera className="h-7 w-7 opacity-95" aria-hidden />
                <div>
                  <div className="font-display text-sm font-extrabold leading-tight">
                    Scan &amp; Translate
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-white/85">
                    Camera OCR translation
                  </div>
                </div>
              </button>
            )}

            {/* Wide tile: Dialect Map */}
            {onNavigateToDialectMap && (
              <button
                type="button"
                onClick={onNavigateToDialectMap}
                className="group col-span-2 relative flex min-h-[104px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 p-4 text-left text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
              >
                <div>
                  <div className="font-display text-base font-extrabold leading-tight">
                    Dialect Map
                  </div>
                  <div className="mt-0.5 text-xs text-white/85">
                    See which Philippine dialects are spoken where
                  </div>
                </div>
              </button>
            )}
          </div>
        </section>

        {/* Human tutor booking — Coming Soon interest section */}
        <section className="space-y-2" aria-label="Learn with humans">
          <TutorInterestSection />
        </section>
      </div>
    </div>
  );
};
