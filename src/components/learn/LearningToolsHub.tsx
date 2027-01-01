import React, { useMemo } from 'react';
// import { ChevronRight } from 'lucide-react';
import { UserProfile } from '../../types';
import { TOOLKIT_MODULES } from '../../data/toolkitModulesData';
import { getToolkitProgress } from '../../utils/toolkitProgress';
import { sounds } from '../../utils/soundEffects';

interface LearningToolsHubProps {
  profile?: UserProfile;
  onOpenTool: (toolId: string) => void;
}

export const LearningToolsHub: React.FC<LearningToolsHubProps> = ({ profile, onOpenTool }) => {
  const toolkitProgress = useMemo(
    () => getToolkitProgress(profile?.completedLessons || []),
    [profile?.completedLessons]
  );

  const tileColors = [
    'from-teal-500 to-teal-700',
    'from-orange-500 to-amber-600',
    'from-indigo-500 to-violet-700',
    'from-sky-500 to-blue-700',
    'from-rose-500 to-pink-700',
    'from-emerald-500 to-green-700',
  ];

  return (
    <div className="grid grid-cols-2 gap-3 animate-in fade-in duration-300">
      {TOOLKIT_MODULES.map((tool, index) => {
        const progress = toolkitProgress[tool.id] || 0;
        const started = progress > 0;
        const colorClass = tileColors[index % tileColors.length];

        return (
          <button
            key={tool.id}
            type="button"
            onClick={() => {
              sounds.playTap();
              onOpenTool(tool.id);
            }}
            className={`group relative flex min-h-[136px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${colorClass} p-4 text-left text-white shadow-sm transition-all hover:brightness-105 active:scale-[0.98]`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-lg backdrop-blur-sm">
                {tool.icon}
              </span>
              {started && (
                <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm">
                  {progress}%
                </span>
              )}
            </div>

            <div className="mt-2 space-y-1">
              <div className="font-display text-sm font-extrabold leading-tight">
                {tool.title}
              </div>
              <div className="line-clamp-2 text-[11px] leading-snug text-white/85">
                {tool.purpose}
              </div>
              {started && (
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};
