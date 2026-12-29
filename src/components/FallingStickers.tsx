import type { CSSProperties } from 'react';
import {
  CaterpillarSticker,
  FlowerSticker,
  HeartSticker,
  LeafSticker,
  MushroomSticker,
  NotebookSticker,
  SapocheFruitSticker,
  SparkleSticker,
} from './Stickers';

type StickerKind =
  | 'sapoche'
  | 'caterpillar'
  | 'mushroom'
  | 'sparkle'
  | 'notebook'
  | 'leaf'
  | 'flower'
  | 'heart';

interface FallingItem {
  id: number;
  kind: StickerKind;
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
  rotStart: string;
  drift: string;
}

const FALLING_ITEMS: FallingItem[] = [
  { id: 1, kind: 'sapoche', left: '3%', size: 'w-11', duration: '21s', delay: '-4s', opacity: 0.52, rotStart: '-16deg', drift: '22px' },
  { id: 2, kind: 'sparkle', left: '10%', size: 'w-6', duration: '16s', delay: '-11s', opacity: 0.62, rotStart: '12deg', drift: '-16px' },
  { id: 3, kind: 'leaf', left: '18%', size: 'w-9', duration: '24s', delay: '-2s', opacity: 0.45, rotStart: '-24deg', drift: '20px' },
  { id: 4, kind: 'flower', left: '26%', size: 'w-8', duration: '19s', delay: '-14s', opacity: 0.48, rotStart: '18deg', drift: '-18px' },
  { id: 5, kind: 'heart', left: '34%', size: 'w-7', duration: '22s', delay: '-7s', opacity: 0.42, rotStart: '-10deg', drift: '14px' },
  { id: 6, kind: 'caterpillar', left: '43%', size: 'w-12', duration: '27s', delay: '-18s', opacity: 0.4, rotStart: '8deg', drift: '24px' },
  { id: 7, kind: 'sparkle', left: '52%', size: 'w-7', duration: '17s', delay: '-5s', opacity: 0.55, rotStart: '-20deg', drift: '-16px' },
  { id: 8, kind: 'mushroom', left: '61%', size: 'w-10', duration: '25s', delay: '-13s', opacity: 0.42, rotStart: '14deg', drift: '18px' },
  { id: 9, kind: 'flower', left: '70%', size: 'w-9', duration: '20s', delay: '-9s', opacity: 0.48, rotStart: '-14deg', drift: '-22px' },
  { id: 10, kind: 'leaf', left: '78%', size: 'w-8', duration: '23s', delay: '-1s', opacity: 0.46, rotStart: '22deg', drift: '16px' },
  { id: 11, kind: 'sapoche', left: '86%', size: 'w-11', duration: '22s', delay: '-16s', opacity: 0.52, rotStart: '10deg', drift: '-20px' },
  { id: 12, kind: 'heart', left: '93%', size: 'w-8', duration: '18s', delay: '-8s', opacity: 0.5, rotStart: '-12deg', drift: '-14px' },
  { id: 13, kind: 'notebook', left: '6%', size: 'w-9', duration: '26s', delay: '-20s', opacity: 0.44, rotStart: '-8deg', drift: '16px' },
  { id: 14, kind: 'sparkle', left: '89%', size: 'w-6', duration: '15s', delay: '-12s', opacity: 0.6, rotStart: '24deg', drift: '-12px' },
  { id: 15, kind: 'flower', left: '15%', size: 'w-7', duration: '21s', delay: '-15s', opacity: 0.4, rotStart: '16deg', drift: '18px' },
  { id: 16, kind: 'leaf', left: '96%', size: 'w-9', duration: '25s', delay: '-6s', opacity: 0.46, rotStart: '-20deg', drift: '-18px' },
];

function renderSticker(kind: StickerKind, size: string) {
  switch (kind) {
    case 'sapoche':
      return <SapocheFruitSticker className={`${size} h-auto`} />;
    case 'caterpillar':
      return <CaterpillarSticker className={`${size} h-auto`} />;
    case 'mushroom':
      return <MushroomSticker className={`${size} h-auto`} />;
    case 'sparkle':
      return <SparkleSticker color="#f2ca38" className={`${size} h-auto`} />;
    case 'notebook':
      return <NotebookSticker className={`${size} h-auto`} />;
    case 'leaf':
      return <LeafSticker className={`${size} h-auto`} />;
    case 'flower':
      return <FlowerSticker className={`${size} h-auto`} />;
    case 'heart':
      return <HeartSticker className={`${size} h-auto`} />;
  }
}

export default function FallingStickers() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {FALLING_ITEMS.map((item) => {
        const style = {
          left: item.left,
          top: 0,
          opacity: item.opacity,
          animationDuration: item.duration,
          animationDelay: item.delay,
          '--sticker-rot-start': item.rotStart,
          '--sticker-drift': item.drift,
        } as CSSProperties;

        return (
          <div
            key={item.id}
            style={style}
            className="animate-sticker-fall absolute select-none"
          >
            {renderSticker(item.kind, item.size)}
          </div>
        );
      })}
    </div>
  );
}
