import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { IMG, PHASES } from '../data';
import { PillButton, Reveal, RoundArrow, cn } from '../components/Primitives';

export default function Progress({ onPlay }) {
  const [index, setIndex] = useState(0);
  const phase = PHASES[index];

  const step = (direction) => {
    setIndex((current) => {
      const next = current + (direction === 'next' ? 1 : -1);
      if (next < 0) return PHASES.length - 1;
      if (next >= PHASES.length) return 0;
      return next;
    });
  };

  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4 sm:mb-10">
            <span className="micro text-white/40">CONSTRUCTION DIARY / 2025—2026</span>
            <span className="hidden items-center gap-2 sm:flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a9d9bd]" />
              <span className="micro text-white/35">LIVE FROM GUZAPE RIDGE</span>
            </span>
            <span className="micro text-white/25">VOL. 04</span>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 xl:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#111] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[710px] lg:rounded-[24px]">
              {PHASES.map((item, imageIndex) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out',
                    imageIndex === index ? 'scale-100 opacity-100' : 'scale-[1.05] opacity-0',
                  )}
                  style={{ filter: 'saturate(.7) contrast(1.05) brightness(.82)' }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 backdrop-blur-xl sm:left-6 sm:top-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e9d6ba]" />
                <span className="text-[8.5px] uppercase tracking-[0.18em] text-white/65">
                  Phase {phase.id} / {phase.season}
                </span>
              </div>

              <button
                type="button"
                onClick={onPlay}
                className="group absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white hover:text-ink sm:right-6 sm:top-6"
                aria-label="Play the construction film"
              >
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={1.3} />
              </button>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="mb-3 flex items-center justify-between text-[8.5px] uppercase tracking-[0.17em] text-white/50">
                  <span>REALIZATION / {phase.status}</span>
                  <span>{phase.progress}%</span>
                </div>
                <div className="h-[2px] w-full bg-white/20">
                  <div
                    className="h-full bg-[#ead8bf] transition-[width] duration-1000 ease-out"
                    style={{ width: `${phase.progress}%` }}
                  />
                </div>
                <p className="mt-4 max-w-[340px] text-[11px] font-light leading-[1.7] text-white/50">
                  Every milestone is documented from the same ridge position. Nothing is rendered
                  or imagined — only what stands today.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140} className="flex flex-col">
            <div className="flex items-center justify-between">
              <span className="micro text-white/40">REALIZATION PROGRESS</span>
              <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-white/30">
                <span className="h-px w-7 bg-white/20" />
                {String(index + 1).padStart(2, '0')} / 0{PHASES.length}
              </span>
            </div>

            <h2 className="display display-gradient-dark mt-5 text-[clamp(3.4rem,6.3vw,6.6rem)] uppercase">
              Watch the
              <br />
              monolith
              <br />
              <span className="inline-flex items-center gap-4">
                take shape
                <span className="hidden h-2 w-2 rounded-full bg-white/25 sm:inline-block" />
              </span>
            </h2>

            <p className="mt-6 max-w-[440px] text-[12.5px] font-light leading-[1.8] text-white/45">
              A residence of this weight is not built quickly. We publish every phase as it
              happens, with the same transparency we apply to the material itself.
            </p>

            <div className="mt-9 flex items-center justify-between border-y border-white/10 py-5">
              <div className="flex items-center gap-2">
                {PHASES.map((item, phaseIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(phaseIndex)}
                    aria-label={`Show phase ${item.id}: ${item.title}`}
                    aria-pressed={phaseIndex === index}
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-full border text-[8.5px] tracking-[0.04em] transition-all duration-300',
                      phaseIndex === index
                        ? 'border-white bg-white text-ink'
                        : 'border-white/15 text-white/35 hover:border-white/45 hover:text-white/70',
                    )}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <RoundArrow direction="prev" onClick={() => step('prev')} label="Previous construction phase" />
                <RoundArrow direction="next" onClick={() => step('next')} label="Next construction phase" />
              </div>
            </div>

            <div className="mt-7">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="micro mb-2.5 text-white/35">
                    MILESTONE {phase.id} / {phase.season}
                  </p>
                  <h3 className="font-display text-[clamp(1.9rem,3.3vw,3rem)] font-normal leading-none tracking-[-0.045em] text-white">
                    {phase.title}
                  </h3>
                </div>
                <span className="rounded-full border border-white/15 px-3 py-1.5 text-[8px] uppercase tracking-[0.17em] text-white/45">
                  {phase.status}
                </span>
              </div>

              <div className="mt-5 h-px w-full bg-white/15">
                <div
                  className="h-px bg-white transition-[width] duration-1000 ease-out"
                  style={{ width: `${phase.progress}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[8px] uppercase tracking-[0.17em] text-white/25">
                <span>Ground works</span>
                <span>{phase.progress}% complete</span>
              </div>

              <p className="mt-5 max-w-[470px] text-[12.5px] font-light leading-[1.8] text-white/50">
                {phase.copy}
              </p>
            </div>

            <div className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-9 lg:pt-10">
              <PillButton href="#consultation" tone="white" size="lg">
                Stay updated
              </PillButton>

              <div className="group relative h-[150px] w-full max-w-[252px] overflow-hidden rounded-[14px] border border-white/15 sm:h-[170px] sm:w-[262px]">
                <img
                  src={IMG.completed}
                  alt="Completed low concrete villa surrounded by grasses and mature trees."
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.17em] text-white/55">
                      COMPLETED VISION
                    </p>
                    <p className="mt-1 font-display text-[15px] tracking-[-0.02em] text-white">
                      The finished monolith
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}