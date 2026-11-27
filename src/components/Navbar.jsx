import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND, EMAIL, LOCATION, NAV_LINKS, PHONE } from '../data';
import { Logo, PillButton, cn, useBodyLock } from './Primitives';

export default function Navbar({ onBookViewing }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useBodyLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href),
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-all duration-500',
          scrolled || menuOpen
            ? 'border-white/10 bg-[#050505]/70 backdrop-blur-2xl'
            : 'border-transparent bg-gradient-to-b from-black/55 to-transparent',
        )}
      >
        <div className="shell grid h-[78px] grid-cols-[1fr_auto_1fr] items-center md:h-[86px]">
          <Logo />

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={cn(
                  'group relative py-2 text-[10px] font-medium tracking-[0.2em] text-white/60 transition-colors hover:text-white',
                  active === link.href.slice(1) && 'text-white',
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute -bottom-[2px] left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full',
                    active === link.href.slice(1) && 'w-full',
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <div className="hidden sm:block">
              <PillButton
                href="#consultation"
                size="sm"
                tone="white"
                ariaLabel="Book a private viewing"
                onClick={() => onBookViewing?.()}
              >
                Book viewing
              </PillButton>
            </div>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-all hover:border-white/40 hover:bg-white/5 md:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-[#050505]/97 backdrop-blur-2xl md:hidden">
          <div className="shell flex h-[78px] shrink-0 items-center justify-between border-b border-white/10">
            <Logo onClick={closeMenu} />
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>

          <nav className="shell flex flex-1 flex-col justify-center py-10" aria-label="Mobile navigation">
            <span className="micro mb-8">DIRECTORY / {LOCATION.toUpperCase()}</span>
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="group flex items-center justify-between border-b border-white/10 py-4"
              >
                <div className="flex items-baseline gap-5">
                  <span className="micro text-white/30">0{index + 1}</span>
                  <span className="font-display text-[13vw] font-normal uppercase leading-[0.92] tracking-[-0.055em] text-white transition-colors group-hover:text-white/50">
                    {link.label}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-white/35 transition-all group-hover:rotate-45 group-hover:text-white"
                  strokeWidth={1.25}
                />
              </a>
            ))}
          </nav>

          <div className="shell border-t border-white/10 py-5">
            <PillButton
              href="#consultation"
              size="lg"
              tone="white"
              className="w-full"
              onClick={closeMenu}
            >
              Book a private viewing
            </PillButton>
          </div>

          <div className="shell grid shrink-0 grid-cols-2 gap-5 border-t border-white/10 py-7">
            <div>
              <p className="micro mb-3">SPEAK TO {BRAND}</p>
              <a href={`mailto:${EMAIL}`} className="block text-sm text-white/75">
                {EMAIL}
              </a>
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="mt-1 block text-sm text-white/45">
                {PHONE}
              </a>
            </div>
            <div className="text-right">
              <p className="micro mb-3">SALES GALLERY</p>
              <p className="text-sm text-white/55">Guzape Hills, Abuja</p>
              <p className="text-sm text-white/35">By appointment only</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}