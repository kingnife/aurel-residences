import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { BRAND_LOWER } from '../data';

export const cn = (...classes) => classes.filter(Boolean).join(' ');

export function useBodyLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const onChange = (event) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -7% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn('reveal', visible && 'is-visible', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export function Logo({ className = '', href = '#home', light = true, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        'group inline-flex items-center gap-2.5 transition-opacity hover:opacity-75',
        light ? 'text-white' : 'text-ink',
        className,
      )}
      aria-label={`${BRAND_LOWER} home`}
    >
      <svg
        viewBox="0 0 40 26"
        fill="none"
        aria-hidden="true"
        className="h-[22px] w-[34px] shrink-0"
      >
        <path
          d="M2 19.2c4.1 0 6.1-4.2 9.1-7.4C14 8.6 16.2 5 19.4 5c3.3 0 5.4 3.2 7.7 6.2 2.6 3.4 4.5 5.3 8.9 5.3"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M2 23.2c4.6 0 6.8-3.6 9.8-6.8 2.5-2.7 4.8-5.7 7.6-5.7 3.1 0 5.2 2.8 7.5 5.7 2.4 2.9 4.8 4.9 11 4.9"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity=".55"
        />
        <circle cx="19.4" cy="2.8" r="1.2" fill="currentColor" />
      </svg>
      <span
        className="font-display text-[17px] font-medium lowercase tracking-[0.08em]"
        style={{ fontFeatureSettings: '"ss01"' }}
      >
        {BRAND_LOWER}
      </span>
    </a>
  );
}

const pillTones = {
  white: 'bg-white text-ink hover:bg-[#e8e8e8]',
  dark: 'bg-charcoal text-white border border-white/15 hover:bg-[#2a2a2a]',
  outline: 'border border-white/25 bg-white/[0.02] text-white hover:bg-white hover:text-ink',
  paper: 'border border-black/15 bg-white/60 text-ink hover:bg-white',
};

const pillSizes = {
  sm: 'h-[42px] pl-5 pr-[5px] text-[9px]',
  md: 'h-[52px] pl-6 pr-[6px] text-[10px]',
  lg: 'h-[58px] pl-7 pr-[7px] text-[10px]',
};

const badgeTones = {
  white: 'bg-ink text-white',
  dark: 'bg-white text-ink',
  outline: 'bg-white text-ink group-hover:bg-ink group-hover:text-white',
  paper: 'bg-ink text-white',
};

export function PillButton({
  children,
  href,
  onClick,
  tone = 'white',
  size = 'md',
  className = '',
  icon: Icon = ArrowUpRight,
  type = 'button',
  ariaLabel,
  disabled = false,
}) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      href={href}
      onClick={onClick}
      type={href ? undefined : type}
      disabled={href ? undefined : disabled}
      aria-label={ariaLabel}
      className={cn(
        'group inline-flex shrink-0 items-center justify-between gap-5 rounded-full font-medium uppercase tracking-[0.14em] transition-all duration-500 disabled:cursor-not-allowed disabled:opacity-50',
        pillTones[tone],
        pillSizes[size],
        className,
      )}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span
        className={cn(
          'flex h-[38px] w-[38px] items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-[1.04]',
          size === 'sm' && 'h-[32px] w-[32px]',
          badgeTones[tone],
        )}
      >
        <Icon
          className="h-[15px] w-[15px] transition-transform duration-500 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:rotate-[12deg]"
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </span>
    </Tag>
  );
}

export function RoundArrow({
  direction = 'next',
  onClick,
  tone = 'dark',
  className = '',
  disabled = false,
  label,
}) {
  const Icon = direction === 'next' ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label || (direction === 'next' ? 'Next slide' : 'Previous slide')}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-25',
        tone === 'dark'
          ? 'border-white/20 text-white hover:border-white hover:bg-white hover:text-ink'
          : 'border-black/20 text-ink hover:border-ink hover:bg-ink hover:text-white',
        className,
      )}
    >
      <Icon className="h-[17px] w-[17px]" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}

export function CornerMark({ className = '', light = true }) {
  return (
    <span
      className={cn(
        'pointer-events-none absolute h-4 w-4',
        light ? 'text-white/30' : 'text-black/25',
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
      <span className="absolute left-1/2 top-0 h-full w-px bg-current" />
    </span>
  );
}

export function Modal({ children, onClose, label, className = '' }) {
  useBodyLock(true);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[95] flex items-center justify-center bg-black/85 px-3 py-5 backdrop-blur-xl sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={cn('modal-card relative w-full', className)}>{children}</div>
    </div>
  );
}

export function CloseButton({ onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close"
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all hover:rotate-90 hover:border-white/60 hover:bg-white hover:text-ink',
        className,
      )}
    >
      <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
    </button>
  );
}

export function FilmModal({ film, onClose }) {
  const [playing, setPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const titleId = useId();
  const duration = 96;
  const frames = film?.images?.length ? film.images : [];
  const frameLength = frames.length ? duration / frames.length : duration;
  const frame = frames.length ? Math.floor(time / frameLength) % frames.length : 0;

  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => {
      setTime((current) => (current + 0.1) % duration);
    }, 100);
    return () => window.clearInterval(id);
  }, [playing]);

  if (!film) return null;

  const format = (value) => {
    const mins = Math.floor(value / 60)
      .toString()
      .padStart(2, '0');
    const secs = Math.floor(value % 60)
      .toString()
      .padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <Modal onClose={onClose} label={film.title} className="max-w-[1480px]">
      <div className="relative aspect-[16/10] max-h-[86vh] overflow-hidden rounded-[20px] bg-black sm:aspect-[16/8.5] sm:rounded-[28px]">
        {frames.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms]',
              index === frame ? 'opacity-100 animate-film-pan' : 'opacity-0',
            )}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/90" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-8">
          <div>
            <div className="micro mb-3 flex items-center gap-3 text-white/60">
              <span className="h-px w-8 bg-white/40" />
              A SILENT FILM / 01:36
            </div>
            <p className="max-w-sm font-display text-xl font-medium tracking-[-0.03em] text-white sm:text-2xl">
              {film.title}
            </p>
          </div>
          <CloseButton onClick={onClose} />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="micro mb-2 text-white/50">{film.eyebrow}</p>
              <p
                id={titleId}
                className="font-display text-3xl font-normal tracking-[-0.04em] text-white sm:text-5xl"
              >
                {film.subtitle}
              </p>
            </div>
            <div className="hidden items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/55 sm:flex">
              <span>{String(frame + 1).padStart(2, '0')}</span>
              <span className="h-px w-6 bg-white/30" />
              <span>{String(frames.length).padStart(2, '0')}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform hover:scale-105"
              aria-label={playing ? 'Pause film' : 'Play film'}
            >
              {playing ? (
                <Pause className="h-4 w-4 fill-current" strokeWidth={1.5} />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={1.5} />
              )}
            </button>
            <div className="flex-1">
              <div className="h-px w-full bg-white/25">
                <div
                  className="h-px bg-white transition-[width] duration-100 ease-linear"
                  style={{ width: `${(time / duration) * 100}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[9px] uppercase tracking-[0.16em] text-white/50">
                <span>{format(time)}</span>
                <span>{format(duration)}</span>
              </div>
            </div>
            <span className="hidden text-[9px] uppercase tracking-[0.18em] text-white/50 md:block">
              {film.location}
            </span>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function Lightbox({ item, onClose }) {
  if (!item) return null;

  return (
    <Modal onClose={onClose} label={item.title} className="max-w-[1180px]">
      <div className="relative overflow-hidden rounded-[24px] bg-[#0b0b0b] p-2 sm:p-3">
        <div className="flex max-h-[68vh] min-h-[220px] items-center justify-center overflow-hidden rounded-[18px] bg-black">
          <img src={item.image} alt={item.alt} className="max-h-[68vh] w-full object-contain" />
        </div>
        <div className="flex items-end justify-between gap-5 px-3 pb-2 pt-5 sm:px-5 sm:pb-3">
          <div>
            <p className="micro mb-2">{item.location}</p>
            <p className="font-display text-2xl tracking-[-0.04em] text-white sm:text-3xl">
              {item.title}
            </p>
          </div>
          <span className="micro pb-1">AUREL / {item.id}</span>
        </div>
        <CloseButton onClick={onClose} className="absolute right-5 top-5" />
      </div>
    </Modal>
  );
}