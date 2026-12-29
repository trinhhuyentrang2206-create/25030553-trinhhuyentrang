import { useState } from 'react';

const BOUNCE_ANIMATIONS = [
  'animate-letter-hop',
  'animate-letter-jelly',
  'animate-letter-spin-pop',
  'animate-letter-swing',
] as const;

interface BouncyTextProps {
  text: string;
  className?: string;
  letterClassName?: string;
  restingTilts?: number[];
}

/**
 * Splits Vietnamese text (NFC normalized so diacritics stay attached) into
 * individually clickable letters that bounce, wiggle, spin, or swing on tap.
 */
export default function BouncyText({
  text,
  className = '',
  letterClassName = '',
  restingTilts,
}: BouncyTextProps) {
  const chars = Array.from(text.normalize('NFC'));
  const [activeAnim, setActiveAnim] = useState<Record<number, { cls: string; nonce: number }>>({});

  const triggerLetter = (index: number) => {
    setActiveAnim((prev) => {
      const current = prev[index];
      const nextNonce = (current?.nonce || 0) + 1;
      const cls = BOUNCE_ANIMATIONS[(index + nextNonce) % BOUNCE_ANIMATIONS.length];
      return {
        ...prev,
        [index]: { cls, nonce: nextNonce },
      };
    });
  };

  return (
    <span className={`inline-flex flex-wrap items-baseline ${className}`} aria-label={text}>
      {chars.map((char, index) => {
        if (char === ' ') {
          return (
            <span key={`space-${index}`} className="inline-block w-[0.26em]" aria-hidden="true">
              {' '}
            </span>
          );
        }

        const anim = activeAnim[index];
        const restingTilt = restingTilts ? restingTilts[index % restingTilts.length] : 0;

        return (
          <span
            key={`${index}-${anim?.nonce || 0}`}
            role="button"
            tabIndex={0}
            aria-hidden="true"
            onClick={() => triggerLetter(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerLetter(index);
              }
            }}
            onAnimationEnd={() => {
              setActiveAnim((prev) => {
                if (!prev[index]) return prev;
                const next = { ...prev };
                delete next[index];
                return next;
              });
            }}
            style={
              restingTilt && !anim
                ? { transform: `rotate(${restingTilt}deg)` }
                : undefined
            }
            className={`inline-block cursor-pointer select-none origin-bottom transition-transform duration-150 hover:-translate-y-1.5 hover:scale-105 ${
              anim ? anim.cls : ''
            } ${letterClassName}`}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}
