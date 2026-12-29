interface StickerProps {
  className?: string;
}

/**
 * Cute green striped caterpillar doodle inspired by the reference portfolio.
 */
export function CaterpillarSticker({ className = 'w-14 h-auto' }: StickerProps) {
  return (
    <svg
      viewBox="0 0 110 48"
      fill="none"
      className={`sticker-cut-sm ${className}`}
      aria-hidden="true"
    >
      {/* White die-cut sticker outline */}
      <path
        d="M14 35C14 23 23 16 33 21C40 12 52 10 61 17C70 11 84 12 91 21C99 21 103 28 99 35C95 41 21 43 14 35Z"
        fill="#fffdf6"
        stroke="#fffdf6"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      {/* Body segments */}
      <ellipse cx="26" cy="31" rx="9" ry="7.5" fill="#d9f7dc" stroke="#188428" strokeWidth="2.4" />
      <ellipse cx="38" cy="27" rx="9.5" ry="8.5" fill="#e6fce8" stroke="#188428" strokeWidth="2.4" />
      <ellipse cx="51" cy="23" rx="9.5" ry="9" fill="#d9f7dc" stroke="#188428" strokeWidth="2.4" />
      <ellipse cx="64" cy="23" rx="9.5" ry="9" fill="#e6fce8" stroke="#188428" strokeWidth="2.4" />
      <ellipse cx="77" cy="25" rx="9.5" ry="9" fill="#d9f7dc" stroke="#188428" strokeWidth="2.4" />
      {/* Stripe lines */}
      <path d="M23 24v13M35 19v15M48 15v16M61 15v16M74 17v16" stroke="#188428" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
      {/* Head */}
      <circle cx="90" cy="26" r="9.5" fill="#f0fdf1" stroke="#188428" strokeWidth="2.4" />
      {/* Eyes */}
      <circle cx="93" cy="23.5" r="2" fill="#1e1915" />
      <circle cx="93.7" cy="22.8" r="0.6" fill="#fff" />
      {/* Smile */}
      <path d="M91 29.5c2 1.2 4.5.8 5.5-.7" stroke="#188428" strokeWidth="1.8" strokeLinecap="round" />
      {/* Tiny antennae */}
      <path d="M88 17c-1.5-4-4-5-6-4M93 17c1-4 3.5-5 5.5-4" stroke="#188428" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Tiny crawling caterpillar for the top bar brand lockup.
 */
export function MiniCaterpillar({ className = 'w-9 h-auto' }: StickerProps) {
  return (
    <svg viewBox="0 0 64 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 23C8 23 11 19 14 14C17 9 23 8 27 14C30 19 33 23 38 23C43 23 48 21 54 19"
        stroke="#188428"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 23C8 23 11 19 14 14C17 9 23 8 27 14C30 19 33 23 38 23C43 23 48 21 54 19"
        stroke="#e6fce8"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 13l3 4M20 9v5M28 14l-3 4M41 20v5" stroke="#188428" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="56" cy="18" r="1.5" fill="#1e1915" />
    </svg>
  );
}

/**
 * Sliced Sapoche (sapodilla) fruit die-cut sticker.
 */
export function SapocheFruitSticker({ className = 'w-16 h-auto' }: StickerProps) {
  return (
    <svg
      viewBox="0 0 92 86"
      fill="none"
      className={`sticker-cut ${className}`}
      aria-hidden="true"
    >
      {/* Die-cut white backing */}
      <ellipse cx="46" cy="46" rx="34" ry="30" transform="rotate(-12 46 46)" fill="#fffdf6" stroke="#fffdf6" strokeWidth="10" />
      {/* Outer brown skin */}
      <ellipse cx="46" cy="46" rx="31" ry="27" transform="rotate(-12 46 46)" fill="#a45e08" stroke="#5e3408" strokeWidth="2.6" />
      {/* Warm flesh */}
      <ellipse cx="46" cy="46" rx="25" ry="21" transform="rotate(-12 46 46)" fill="#e7b670" stroke="#7d460a" strokeWidth="1.6" />
      {/* Starry center */}
      <ellipse cx="46" cy="46" rx="12" ry="9" transform="rotate(-12 46 46)" fill="#d69444" opacity="0.65" />
      {/* Shiny black-brown seeds */}
      <ellipse cx="41" cy="44" rx="2.6" ry="5" transform="rotate(-28 41 44)" fill="#2b180b" />
      <ellipse cx="51" cy="47" rx="2.6" ry="5" transform="rotate(24 51 47)" fill="#2b180b" />
      <ellipse cx="44" cy="52" rx="2.4" ry="4.4" transform="rotate(6 44 52)" fill="#2b180b" />
      {/* Little stem & leaf */}
      <path d="M39 19c-1-6 1-11 4-13" stroke="#5e3408" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M41 13c7-7 17-7 21-1-5 6-14 7-21 1Z" fill="#2e9a3d" stroke="#186022" strokeWidth="2" strokeLinejoin="round" />
      <path d="M43 13c5-1.5 11-2 16-1" stroke="#186022" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Hand-drawn yellow squiggle underline (like Education in the screenshot).
 */
export function SquiggleUnderline({ color = '#f2ca38', className = 'w-44 h-3' }: StickerProps & { color?: string }) {
  return (
    <svg viewBox="0 0 180 14" fill="none" className={className} preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M3 8.5C15 1.5 27 13 39 7C51 1 63 13 75 7C87 1 99 13 111 7C123 1 135 13 147 7C159 1 169 11 177 6.5"
        stroke={color}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn oval doodle ring around a section title (like Skills in the screenshot).
 */
export function OvalRingDoodle({ color = '#8f7208', className = '' }: StickerProps & { color?: string }) {
  return (
    <svg
      viewBox="0 0 220 74"
      fill="none"
      className={`pointer-events-none ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M16 42C12 18 58 6 116 7C172 8 212 20 207 40C202 60 156 68 102 66C48 64 11 54 14 34C17 16 64 8 110 9"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Cute mushroom sketch sticker (inspired by the hand-drawn mushroom cap in screenshot 1).
 */
export function MushroomSticker({ className = 'w-20 h-auto' }: StickerProps) {
  return (
    <svg viewBox="0 0 110 100" fill="none" className={`sticker-cut ${className}`} aria-hidden="true">
      <path
        d="M14 54C14 26 33 14 55 14C77 14 96 26 96 54C96 59 86 62 72 62L70 84C69 90 41 90 40 84L38 62C24 62 14 59 14 54Z"
        fill="#fffdf6"
        stroke="#fffdf6"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      {/* Stem */}
      <path
        d="M41 56L39 81C39 86 71 86 71 81L69 56"
        fill="#f7eed8"
        stroke="#a45e08"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Cap */}
      <path
        d="M15 54C15 27 33 15 55 15C77 15 95 27 95 54C95 58 84 62 55 62C26 62 15 58 15 54Z"
        fill="#fdf7e7"
        stroke="#a45e08"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Scalloped inner rim */}
      <path
        d="M21 55C26 48 34 48 38 55C44 47 52 47 55 55C60 47 68 47 72 55C78 48 85 48 89 55"
        stroke="#a45e08"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Decorative cap spots */}
      <ellipse cx="38" cy="34" rx="6" ry="4.5" transform="rotate(-18 38 34)" fill="#e8ba62" opacity="0.65" />
      <ellipse cx="66" cy="29" rx="7" ry="5" transform="rotate(14 66 29)" fill="#e8ba62" opacity="0.65" />
      <circle cx="53" cy="41" r="3.5" fill="#e8ba62" opacity="0.65" />
    </svg>
  );
}

/**
 * Playful four-point sparkle sticker.
 */
export function SparkleSticker({ color = '#f2ca38', className = 'w-8 h-8' }: StickerProps & { color?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={`sticker-cut-sm ${className}`} aria-hidden="true">
      <path
        d="M24 4L28.5 19.5L44 24L28.5 28.5L24 44L19.5 28.5L4 24L19.5 19.5L24 4Z"
        fill={color}
        stroke="#fffdf6"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M24 4L28.5 19.5L44 24L28.5 28.5L24 44L19.5 28.5L4 24L19.5 19.5L24 4Z"
        fill={color}
        stroke="#5e3408"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Small hand-drawn paper notebook / PDF stamp sticker.
 */
export function NotebookSticker({ className = 'w-12 h-auto' }: StickerProps) {
  return (
    <svg viewBox="0 0 64 68" fill="none" className={`sticker-cut-sm ${className}`} aria-hidden="true">
      <rect x="8" y="8" width="48" height="52" rx="6" fill="#fffdf6" stroke="#fffdf6" strokeWidth="7" />
      <rect x="10" y="10" width="44" height="48" rx="5" fill="#f7eed6" stroke="#183088" strokeWidth="2.4" />
      <path d="M18 22H46M18 31H46M18 40H36" stroke="#183088" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="43" cy="44" r="6" fill="#f2ca38" stroke="#1e1915" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Translucent butter-yellow washi tape strip for pinning the ID photo card.
 */
export function WashiTape({ className = 'w-24 h-6' }: StickerProps) {
  return (
    <svg viewBox="0 0 110 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 3L106 1L103 26L1 27L4 3Z"
        fill="#f2ca38"
        fillOpacity="0.72"
      />
      <path
        d="M12 10H96M8 18H90"
        stroke="#fff6de"
        strokeWidth="1.5"
        strokeOpacity="0.65"
        strokeDasharray="6 6"
      />
    </svg>
  );
}

/**
 * Cute hand-drawn curved arrow doodle.
 */
export function CurvedArrowSticker({ color = '#a45e08', className = 'w-12 h-auto' }: StickerProps & { color?: string }) {
  return (
    <svg viewBox="0 0 64 56" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 10C22 8 38 18 44 46"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M34 39L44 47L53 36"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Cute green leaf die-cut sticker.
 */
export function LeafSticker({ className = 'w-10 h-auto' }: StickerProps) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={`sticker-cut-sm ${className}`} aria-hidden="true">
      <path
        d="M12 42C12 20 26 10 44 10C44 28 34 42 12 42Z"
        fill="#fffdf6"
        stroke="#fffdf6"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path
        d="M13 41C13 21 26 11 43 11C43 27 33 41 13 41Z"
        fill="#cfeccf"
        stroke="#1c7829"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M10 44L34 20" stroke="#1c7829" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M23 31L22 23M28 26L35 26" stroke="#1c7829" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Cute daisy flower die-cut sticker.
 */
export function FlowerSticker({ className = 'w-10 h-auto' }: StickerProps) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={`sticker-cut-sm ${className}`} aria-hidden="true">
      <circle cx="28" cy="14" r="8" fill="#fffdf6" stroke="#a45e08" strokeWidth="2" />
      <circle cx="42" cy="24" r="8" fill="#fffdf6" stroke="#a45e08" strokeWidth="2" />
      <circle cx="37" cy="40" r="8" fill="#fffdf6" stroke="#a45e08" strokeWidth="2" />
      <circle cx="19" cy="40" r="8" fill="#fffdf6" stroke="#a45e08" strokeWidth="2" />
      <circle cx="14" cy="24" r="8" fill="#fffdf6" stroke="#a45e08" strokeWidth="2" />
      <circle cx="28" cy="28" r="8.5" fill="#f2ca38" stroke="#8f7208" strokeWidth="2.2" />
    </svg>
  );
}

/**
 * Cute tiny terracotta heart sticker.
 */
export function HeartSticker({ className = 'w-9 h-auto' }: StickerProps) {
  return (
    <svg viewBox="0 0 52 48" fill="none" className={`sticker-cut-sm ${className}`} aria-hidden="true">
      <path
        d="M26 41C26 41 7 29 7 16C7 10 11.5 6 17 6C21 6 24.5 8.5 26 12C27.5 8.5 31 6 35 6C40.5 6 45 10 45 16C45 29 26 41 26 41Z"
        fill="#fffdf6"
        stroke="#fffdf6"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M26 39.5C26 39.5 9 28.5 9 16.5C9 11.5 12.8 8 17.2 8C20.8 8 24 10.2 26 13.5C28 10.2 31.2 8 34.8 8C39.2 8 43 11.5 43 16.5C43 28.5 26 39.5 26 39.5Z"
        fill="#f2c4ba"
        stroke="#a32619"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
