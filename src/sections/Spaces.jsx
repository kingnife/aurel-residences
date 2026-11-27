import { useRef, useState } from 'react';
import { ArrowUpRight, Heart } from 'lucide-react';
import { BRAND, IMG, RESIDENCES } from '../data';
import { Reveal, RoundArrow, cn } from '../components/Primitives';

export default function Spaces() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [saved, setSaved] = useState(() => new Set());

  const scrollToCard = (cardIndex) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-residence-card]');
    if (!card) return;
    const gap = 18;
    track.scrollTo({
      left: cardIndex * (card.getBoundingClientRect().width + gap),
      behavior: 'smooth',
    });
  };

  const slide = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-residence-card]');
    if (!card) return;
    const amount = card.getBoundingClientRect().width + 18;
    track.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-residence-card]');
    if (!card) return;
    const amount = card.getBoundingClientRect().width + 18;
    const next = Math.min(
      RESIDENCES.length - 1,
      Math.max(0, Math.round(track.scrollLeft / amount)),
    );
    setActive(next);
  };

  const toggleSaved = (id) => {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section id="residences" className="relative overflow-hidden bg-ink py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#151515] sm:aspect-[16/9] sm:rounded-[24px] lg:aspect-[2.32/1]">
            <img
              src={IMG.spacesBanner}
              alt="Cantilevered black timber villa floating above a dark basalt ridge beneath a storm sky."
              className="h-full w-full object-cover object-[50%_56%]"
              style={{ filter: 'saturate(.5) contrast(1.06) brightness(.9)' }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/5 to-black/30" />

            <div className="absolute left-5 top-5 flex items-center gap-2.5 sm:left-7 sm:top-7">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              <span className="text-[8.5px] uppercase tracking-[0.2em] text-white/55">
                {BRAND} / ARCHITECTURAL COLLECTION
              </span>
            </div>

            <h2 className="absolute inset-x-0 top-[44%] -translate-y-1/2 text-center">
              <span className="display bg-gradient-to-b from-white via-white/80 to-white/[0.06] bg-clip-text text-[clamp(5.2rem,28.5vw,31rem)] uppercase tracking-[-0.085em] text-transparent">
                Spaces
              </span>
            </h2>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25">
                  <ArrowUpRight className="h-3.5 w-3.5 text-white" strokeWidth={1.4} />
                </span>
                <span className="text-[8.5px] uppercase tracking-[0.2em] text-white/55">
                  TRUSTED BY RESIDENTS
                </span>
              </div>
              <span className="text-[8.5px] uppercase tracking-[0.2em] text-white/55">
                ENGINEERED FOR SILENCE
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-[0.26fr_0.74fr] lg:gap-12">
          <Reveal className="flex flex-col justify-between">
            <div>
              <p className="micro text-white/35">RESIDENCES / 001—004</p>
              <p className="mt-6 max-w-[210px] font-display text-[26px] font-normal leading-[1.02] tracking-[-0.045em] text-white/75">
                Defining the new standard.
              </p>
              <p className="mt-4 max-w-[220px] text-[11px] font-light leading-[1.7] text-white/35">
                Four distinct plans, one uncompromising set of materials. Each home holds its own
                relationship with the ridge.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-2">
              <RoundArrow direction="prev" onClick={() => slide('prev')} label="Previous residence" />
              <RoundArrow direction="next" onClick={() => slide('next')} label="Next residence" />
              <span className="ml-4 font-display text-[11px] tracking-[0.08em] text-white/30">
                {String(active + 1).padStart(2, '0')} / 0{RESIDENCES.length}
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="display max-w-[720px] text-[clamp(2.6rem,4.7vw,4.8rem)] uppercase tracking-[-0.06em] text-white">
                A new standard
                <br />
                <span className="bg-gradient-to-r from-white via-white/70 to-white/25 bg-clip-text text-transparent">
                  of quiet.
                </span>
              </h3>
              <div className="mb-1 flex items-center gap-3 whitespace-nowrap">
                <span className="h-px w-8 bg-white/25" />
                <span className="micro text-white/35">AVAILABLE 2026</span>
              </div>
            </div>

            <div
              ref={trackRef}
              onScroll={handleScroll}
              className="hide-scrollbar mt-8 flex snap-x snap-mandatory gap-[18px] overflow-x-auto pb-1"
            >
              {RESIDENCES.map((residence) => {
                const isSaved = saved.has(residence.id);
                return (
                  <article
                    key={residence.id}
                    data-residence-card
                    className="group w-[86%] shrink-0 snap-start sm:w-[62%] lg:w-[72%]"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#121212]">
                      <img
                        src={residence.image}
                        alt={residence.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/15" />
                      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
                        <span className="rounded-full border border-white/20 bg-black/20 px-2.5 py-1 text-[8.5px] uppercase tracking-[0.18em] text-white/70 backdrop-blur-md">
                          {String(RESIDENCES.indexOf(residence) + 1).padStart(2, '0')} / PLAN
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleSaved(residence.id)}
                          aria-label={isSaved ? `Remove ${residence.name} from saved` : `Save ${residence.name}`}
                          aria-pressed={isSaved}
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300',
                            isSaved
                              ? 'border-white bg-white text-ink'
                              : 'border-white/25 bg-black/15 text-white hover:border-white/70 hover:bg-white hover:text-ink',
                          )}
                        >
                          <Heart
                            className={cn('h-4 w-4', isSaved && 'fill-current')}
                            strokeWidth={1.4}
                          />
                        </button>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <p className="micro mb-2 text-white/50">{BRAND} RESIDENCE</p>
                        <div className="flex items-end justify-between gap-3">
                          <p className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium uppercase leading-none tracking-[-0.055em] text-white">
                            {residence.name}
                          </p>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-ink">
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.4} />
                          </span>
                        </div>
                        <p className="mt-3 max-w-[340px] text-[11px] font-light leading-[1.65] text-white/55">
                          {residence.copy}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-3 text-[8.5px] uppercase tracking-[0.16em] text-white/40">
                          <span>{residence.area}</span>
                          <span>{residence.beds}</span>
                          <span>{residence.orientation}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-7 flex items-center gap-4">
              <div className="flex flex-1 gap-1.5">
                {RESIDENCES.map((residence, residenceIndex) => (
                  <button
                    key={residence.id}
                    type="button"
                    onClick={() => scrollToCard(residenceIndex)}
                    aria-label={`Go to ${residence.name}`}
                    aria-pressed={active === residenceIndex}
                    className={cn(
                      'h-[2px] flex-1 transition-all duration-500',
                      active === residenceIndex ? 'bg-white' : 'bg-white/20 hover:bg-white/40',
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => scrollToCard(Math.min(active + 1, RESIDENCES.length - 1))}
                className="flex items-center gap-2 text-[8.5px] uppercase tracking-[0.18em] text-white/35 transition-colors hover:text-white"
              >
                Drag to explore
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.4} />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}