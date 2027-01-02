import React, { useEffect, useState } from 'react';

interface Bubble {
  id: number;
  x: number;
  y: number;
  word: string;
  lang: string;
}

const SULTI_WORDS = [
  { word: 'Sulti', lang: 'Bisaya' },
  { word: 'Salita', lang: 'Tagalog' },
  { word: 'Hambal', lang: 'Hiligaynon' },
  { word: 'Sao', lang: 'Ilocano' },
  { word: 'Sabi', lang: 'Filipino' },
  { word: 'Speak', lang: 'English' },
  { word: 'Habla', lang: 'Spanish' },
  { word: 'Parle', lang: 'French' },
  { word: 'Hanasu', lang: 'Japanese' },
  { word: 'Mal', lang: 'Korean' },
  { word: 'Shuō', lang: 'Mandarin' },
];

export const GlassCrackOverlay: React.FC = () => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    let index = 0;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, button, a, select, textarea, form')) return;

      const entry = SULTI_WORDS[index % SULTI_WORDS.length];
      index += 1;

      const id = Date.now() + Math.random();
      setBubbles((prev) => [...prev, { id, x: e.clientX, y: e.clientY, ...entry }]);

      window.setTimeout(() => {
        setBubbles((prev) => prev.filter((b) => b.id !== id));
      }, 1200);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {bubbles.map((b) => (
        <div
          key={b.id}
          style={{ left: b.x, top: b.y }}
          className="absolute -translate-x-1/2 -translate-y-full -mt-2 animate-bounce rounded-2xl border border-teal-200 bg-white/95 px-3 py-1.5 shadow-md"
        >
          <span className="text-xs font-extrabold text-teal-700">{b.word}</span>
          <span className="ml-1.5 text-[10px] font-medium text-stone-400">
            {b.lang}
          </span>
        </div>
      ))}
    </div>
  );
};