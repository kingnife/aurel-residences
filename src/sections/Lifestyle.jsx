import { useState } from 'react';
import { ArrowUpRight, MapPin, Play } from 'lucide-react';
import { URBAN_SLIDES } from '../data';
import { PillButton, Reveal, RoundArrow, cn } from '../components/Primitives';

export default function Lifestyle({ onPlay }) {
  const [index, setIndex] = useState(0);
  const slide = URBAN_SLIDES[index];

  const step = (direction) => {
    setIndex(
      (current) =>
        (current + (direction === 'next' ? 1 : -1) + URBAN_SLIDES.length) %
        URBAN_SLIDES.length,
    );
  };

  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />
      <div className="shell">
        <Reveal>
          <div className="grid gap-5 border-b border-white/10 pb-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
            <span className="micro text-white/45">LOCAL ECOSYSTEM</span>
            <p className="text-center font-display text-[15px] font-normal tracking-[-0.025em] text-white/80 sm:text-[17px]">
              Your daily needs, steps away.
            </p>
            <div className="flex items-center justify-between gap-6 md:justify-end">
              <div className="text-right">
                <p className="micro text-white/45">24/7 RESIDENT ACCESS</p>
                <p className="mt-1 text-[10px] font-light text-white/25">
                  Concierge, security & private arrival
                </p>
              </div>
              <div className="flex gap-2">
                <RoundArrow direction="prev" onClick={() => step('prev')} label="Previous local space" />
                <RoundArrow direction="next" onClick={() => step('next')} label="Next local space" />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 xl:gap-24">
          <Reveal className="flex flex-col justify-between">
            <div>
              <span className="micro inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-white/45">
                <span className="h-1 w-1 rounded-full bg-white/60" />
                MULTI-SPACE
              </span>
              <h2 className="display display-gradient-dark mt-7 text-[clamp(4rem,8.6vw,8.3rem)] uppercase">
                The urban
                <br />
                commons
              </h2>
              <p className="mt-7 max-w-[400px] text-[13px] font-light leading-[1.8] text-white/50">
                An organic grocer, a low-lit café, a members&apos; wellness club and a quiet
                coworking floor. A private ecosystem shared by four residences and no one else —
                reached by a single shaded path.
              </p>
              <div className="mt-8">
                <PillButton href="#location" tone="outline" size="md">
                  Explore location
                </PillButton>
              </div>
            </div>

            <div className="mt-14">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-display text-sm tracking-[0.04em] text-white/70">
                  {String(index + 1).padStart(2, '0')}
                  <span className="text-white/25"> / 0{URBAN_SLIDES.length}</span>
                </span>
                <span className="micro text-white/35" aria-live="polite">
                  {slide.kicker}
                </span>
              </div>
              <div className="flex gap-1.5">
                {URBAN_SLIDES.map((item, itemIndex) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setIndex(itemIndex)}
                    aria-label={`Show ${item.title}`}
                    aria-pressed={itemIndex === index}
                    className="group relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/15"
                  >
                    <span
                      className={cn(
                        'absolute inset-y-0 left-0 bg-white transition-all duration-700',
                        itemIndex < index && 'w-full opacity-40',
                        itemIndex === index && 'w-full',
                        itemIndex > index && 'w-0',
                      )}
                    />
                  </button>
                ))}
              </div>
              <p className="mt-4 font-display text-lg tracking-[-0.03em] text-white/80">
                {slide.title}
                <span className="ml-3 text-[11px] font-light tracking-normal text-white/30">
                  {slide.detail}
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={140} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#121212] sm:aspect-[16/11] lg:aspect-[4/3.4] lg:rounded-[24px]">
              {URBAN_SLIDES.map((item, itemIndex) => (
                <img
                  key={item.title}
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out',
                    itemIndex === index
                      ? 'scale-100 opacity-100'
                      : 'scale-[1.04] opacity-0',
                  )}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/25" />

              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 backdrop-blur-xl">
                <MapPin className="h-3 w-3 text-white/60" strokeWidth={1.4} />
                <span className="text-[8.5px] uppercase tracking-[0.18em] text-white/60">
                  Pavilion 01 / Guzape Ridge
                </span>
              </div>

              <button
                type="button"
                onClick={onPlay}
                className="group absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:bg-white hover:text-ink sm:h-[88px] sm:w-[88px]"
                aria-label="Play the pavilion film"
              >
                <Play className="ml-1 h-5 w-5 fill-current sm:h-6 sm:w-6" strokeWidth={1.2} />
                <span className="absolute -bottom-8 whitespace-nowrap text-[8.5px] uppercase tracking-[0.2em] text-white/55 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
                  Play pavilion film
                </span>
              </button>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 sm:p-7">
                <div>
                  <p className="micro mb-2 text-white/45">{slide.kicker}</p>
                  <p className="font-display text-2xl font-normal tracking-[-0.045em] text-white sm:text-4xl">
                    {slide.title}
                  </p>
                  <p className="mt-1.5 text-[11px] font-light text-white/50">{slide.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => step('next')}
                  className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition-all hover:bg-white hover:text-ink"
                  aria-label="Next local space"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" strokeWidth={1.4} />
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="micro text-white/30">AMENITIES FOR FOUR RESIDENCES ONLY</span>
              <span className="micro text-white/20">EST. 2026</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}