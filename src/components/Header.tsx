import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MiniCaterpillar } from './Stickers';

export type NavSectionId = 'gioi-thieu' | 'du-an' | 'tong-ket';

interface HeaderProps {
  activePage: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'du-an', label: 'Dự án' },
  { id: 'tong-ket', label: 'Tổng kết' },
];

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      if (maxScroll <= 4) {
        setScrollProgress(0);
        return;
      }
      const next = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setScrollProgress(next);
    };

    const handleScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    // Re-check shortly after page switch renders new content height
    const timer = window.setTimeout(updateProgress, 120);

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize);

    return () => {
      window.clearTimeout(timer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [activePage]);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  // Subtle inching squash/stretch synced to scroll progress
  const inchWave = Math.sin(scrollProgress * Math.PI * 24);
  const inchScaleX = 1 + inchWave * 0.08;
  const inchOffsetY = Math.abs(inchWave) * -2.2;

  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#gioi-thieu"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('gioi-thieu');
          }}
          className="font-serif text-2xl font-extrabold tracking-tight text-sapoche-caramel whitespace-nowrap shrink-0 transition-colors hover:text-forest-dark"
        >
          Portfolio
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-sapoche-caramel' : 'text-ink hover:text-sapoche-caramel'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-0.5 bg-sapoche-butter transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink md:hidden hover:bg-black/5 cursor-pointer"
          aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Scroll-synced caterpillar track running along the bottom border of the header */}
      <div
        className="pointer-events-none relative mx-auto h-0 max-w-6xl px-6 lg:px-8"
        aria-hidden="true"
      >
        <div className="relative w-full">
          {/* Subtle leaf-green progress trail behind the caterpillar */}
          <div
            className="absolute bottom-[-1px] left-0 h-[2.5px] rounded-full bg-sapoche-leaf/70 transition-none"
            style={{ width: `${(scrollProgress * 100).toFixed(2)}%` }}
          />
          {/* Caterpillar crawling from left to right matching scroll progress */}
          <div
            className="absolute bottom-[-2px] left-0 transition-none"
            style={{
              left: `calc(${(scrollProgress * 100).toFixed(2)}% - ${(scrollProgress * 36).toFixed(1)}px)`,
              transform: `translateY(${inchOffsetY.toFixed(2)}px) scaleX(${inchScaleX.toFixed(3)})`,
              transformOrigin: 'center bottom',
            }}
          >
            <MiniCaterpillar className="h-5 w-9" />
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-ink bg-surface px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Điều hướng di động">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-forest-soft text-sapoche-caramel'
                      : 'text-ink-secondary hover:bg-black/5 hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
