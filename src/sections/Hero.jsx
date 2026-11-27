import { useEffect, useState } from 'react';
import { Home, MapPin, Play } from 'lucide-react';
import { BRAND, IMG, LOCATION, TERRAIN } from '../data';
import {
  PillButton,
  Reveal,
  cn,
  useReducedMotion,
} from '../components/Primitives';

const telemetry = [
  {
    label: 'MONOLITH VOLUME',
    value: 'Living space: 540 m²',
    Icon: Home,
  },
  {
    label: 'ALTITUDE LOCATION',
    value: 'Above sea level: 580 m',
    Icon: MapPin,
  },
];

function TelemetryCard({ item, compact = false }) {
  const { label, value, Icon } = item;
  return (
    <div
      className={cn(
        'glass flex items-center rounded-[18px]',
        compact ? 'gap-3 px-3 py-3' : 'w-[238px] gap-4 px-4 py-4',
      )}
    >
      <span
        className={cn(
          'flex shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white',
          compact ? 'h-8 w-8' : 'h-10 w-10',
        )}
      >
        <Icon className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} strokeWidth={1.25} />
      </span>
      <div className="min-w-0">
        <p className={cn('micro text-white/45', compact && 'text-[8px] tracking-[0.14em]')}>
          {label}
        </p>
        <p
          className={cn(
            'font-display font-normal tracking-[-0.02em] text-white/90',
            compact ? 'mt-1 text-[10.5px] leading-snug' : 'mt-1.5 text-[15px]',
          )}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export default function Hero({ onPlay }) {
  const [offset, setOffset] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setOffset(Math.min(window.scrollY, 900));
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-stretch overflow-hidden bg-ink lg:h-[100svh]"
    >
      <div
        className="absolute inset-0"
        style={
          reduced
            ? undefined
            : { transform: `translate3d(0, ${offset * 0.16}px, 0)` }
        }
      >
        <img
          src={IMG.hero}
          alt="Cantilevered concrete and timber villa embedded into a rocky hillside, surrounded by mature trees."
          className="h-[112%] w-full object-cover object-[56%_48%]"
          style={{ filter: 'saturate(.68) contrast(1.06) brightness(.7)' }}
        />
      </div>

      <div className="absolute inset-0 bg-[#050505]/44" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/85 via-transparent to-[#050505]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/75 via-transparent to-[#050505]/25" />
      <div className="absolute inset-x-0 top-[52%] h-[35%] bg-[radial-gradient(ellipse_at_50%_50%,rgba(197,146,98,0.13),transparent_68%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#050505] via-[#050505]/82 to-transparent" />

      <svg
        viewBox="0 0 1600 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-[118px] z-10 h-[180px] w-full opacity-60"
        aria-hidden="true"
      >
        <path
          d="M0 218C195 212 257 156 406 170c154 15 194 78 366 68 154-9 250-105 401-92 156 14 255 79 427 61v53H0z"
          fill="#050505"
          opacity=".58"
        />
        <path
          d="M0 240c191-7 307-35 464-27 176 10 245 37 409 29 194-10 328-44 727-23v41H0z"
          fill="#050505"
          opacity=".76"
        />
      </svg>

      <div className="shell relative z-30 flex w-full flex-col justify-between pb-5 pt-[102px] sm:pb-7 md:pt-[116px] lg:pb-7">
        <div className="flex items-start justify-between gap-6">
          <div className="hidden items-start gap-8 lg:flex">
            <div className="pt-2">
              <p className="micro text-white/50">A NEW LANDMARK / 2026</p>
              <p className="mt-4 max-w-[150px] text-[11px] leading-relaxed text-white/40">
                Architecture carved into the hills of {LOCATION}.
              </p>
            </div>
          </div>

          <div className="hidden items-stretch gap-3 lg:flex">
            {telemetry.map((item) => (
              <TelemetryCard key={item.label} item={item} />
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute left-12 top-1/2 hidden -translate-y-1/2 items-center gap-4 lg:flex">
          <span className="micro [writing-mode:vertical-rl] text-white/30">
            GUZAPE RIDGE / 05° 12&apos; N
          </span>
          <span className="h-16 w-px bg-white/25" />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-4 lg:hidden">
          {telemetry.map((item) => (
            <TelemetryCard key={item.label} item={item} compact />
          ))}
        </div>

        <div className="relative min-h-[280px] flex-1">
          <div className="absolute left-1/2 top-[23%] z-20 flex -translate-x-1/2 flex-col items-center">
            <span className="mb-4 hidden text-[9px] uppercase tracking-[0.18em] text-white/50 sm:block">
              Watch the film / 01:36
            </span>
            <button
              type="button"
              onClick={onPlay}
              aria-label="Watch the AUREL property film"
              className="group relative flex h-[78px] w-[78px] items-center justify-center rounded-full border border-white/30 bg-white/[0.09] text-white shadow-[0_10px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-white/70 hover:bg-white hover:text-ink sm:h-[92px] sm:w-[92px]"
            >
              <span className="absolute inset-[-10px] rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110" />
              <Play className="ml-1 h-5 w-5 fill-current sm:h-6 sm:w-6" strokeWidth={1.2} />
            </button>
          </div>

          <h1
            className="display display-gradient-dark absolute inset-x-0 top-[61%] -translate-y-1/2 select-none whitespace-nowrap text-center text-[clamp(7rem,17.3vw,18rem)] font-medium uppercase leading-[0.72] tracking-[-0.08em]"
            aria-label={BRAND}
          >
            {BRAND}
          </h1>

          <div className="absolute bottom-[2%] left-0 hidden items-center gap-3 lg:flex">
            <span className="h-px w-8 bg-white/35" />
            <span className="micro text-white/45">{TERRAIN.toUpperCase()}</span>
          </div>
          <div className="absolute bottom-[2%] right-0 hidden items-center gap-3 lg:flex">
            <span className="micro text-white/40">RESIDENCE 001—004</span>
            <span className="h-px w-8 bg-white/35" />
          </div>
        </div>

        <Reveal delay={250} className="border-t border-white/15 pt-5 sm:pt-6">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_auto_1fr]">
            <div>
              <p className="font-display text-[22px] font-normal tracking-[-0.035em] text-white sm:text-[25px]">
                Designed for the unhurried observer.
              </p>
              <p className="mt-2 max-w-[390px] text-[11px] leading-relaxed text-white/45">
                Four monolithic residences held between rock and sky — an architecture of
                stillness above {LOCATION}.
              </p>
            </div>

            <div className="order-last justify-self-start md:order-none md:justify-self-center">
              <PillButton href="#residences" tone="white" size="md">
                View residences
              </PillButton>
            </div>

            <div className="hidden max-w-[260px] justify-self-end text-right md:block">
              <p className="micro mb-3">A STUDY IN SOLITUDE</p>
              <p className="text-[10px] leading-[1.65] text-white/35">
                Twenty-two hectares of protected ridge. One private road. No through traffic,
                no adjacent windows, no compromise.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}