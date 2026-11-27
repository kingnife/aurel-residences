import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BRAND, CITY, COUNTRY, GALLERY, IMG, LOCATION } from '../data';
import {
  PillButton,
  Reveal,
  RoundArrow,
  cn,
} from '../components/Primitives';

export default function Intro({ onOpenImage }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const scrollGallery = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('[data-gallery-card]');
    const amount = card ? card.getBoundingClientRect().width + 18 : 340;
    track.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;
    const progress = track.scrollLeft / max;
    setActive(Math.round(progress * (GALLERY.length - 1)));
  };

  return (
    <section id="about" className="relative overflow-hidden bg-ink py-20 sm:py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="shell">
        <Reveal>
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
            <span className="micro">PROJECT DOSSIER / 01</span>
            <span className="micro hidden sm:block">{LOCATION.toUpperCase()}</span>
            <span className="micro text-white/30">2019—2026</span>
          </div>

          <div className="relative">
            <h2 className="display display-gradient-dark text-center text-[clamp(4.3rem,12.9vw,13.4rem)] uppercase tracking-[-0.075em]">
              Beyond reach
            </h2>
            <span className="absolute left-0 top-1/2 hidden h-px w-[9vw] -translate-y-1/2 bg-gradient-to-r from-white/25 to-transparent lg:block" />
            <span className="absolute right-0 top-1/2 hidden h-px w-[9vw] -translate-y-1/2 bg-gradient-to-l from-white/25 to-transparent lg:block" />
          </div>

          <div className="mt-10 grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.15fr_0.75fr_0.35fr] md:items-end lg:mt-12">
            <div>
              <p className="max-w-[430px] text-[15px] font-light leading-[1.75] text-white/65 sm:text-[17px]">
                AUREL is not a development in the ordinary sense. It is a quiet agreement
                between architecture, altitude and the people who choose to disappear for a
                while.
              </p>
              <a
                href="#features"
                className="mt-7 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/40 transition-colors hover:text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20">
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.4} />
                </span>
                Scroll to explore
              </a>
            </div>

            <button
              type="button"
              onClick={() => onOpenImage(GALLERY[1])}
              className="group relative hidden h-[150px] w-full max-w-[280px] overflow-hidden rounded-[14px] border border-white/10 text-left md:block"
              aria-label="View Window Study"
            >
              <img
                src={IMG.introDetail}
                alt="Board-formed concrete volumes with deep shadows and cantilevered corners."
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                style={{ filter: 'saturate(.55) brightness(.9)' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
              <span className="absolute bottom-3 left-3 micro text-white/70">MATERIAL STUDY / 002</span>
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </button>

            <div className="flex items-center justify-between md:h-full md:flex-col md:items-end md:justify-between">
              <span className="micro">SILENCE THAT SPEAKS</span>
              <span className="font-display text-[11px] tracking-[0.12em] text-white/25">
                05°12&apos;N / 07°29&apos;E
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-10 lg:mt-32 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <Reveal>
            <p className="micro mb-7 text-white/45">ABOUT {BRAND}</p>
            <h3 className="display display-gradient-dark text-[clamp(3.2rem,7.6vw,7rem)] uppercase">
              About
              <br />
              {BRAND}
            </h3>
          </Reveal>

          <Reveal delay={140} className="flex flex-col justify-end lg:pb-1">
            <p className="max-w-[400px] font-display text-2xl font-normal leading-[1.1] tracking-[-0.045em] text-white sm:text-[31px]">
              We architect solitude.
            </p>
            <p className="mt-5 max-w-[440px] text-[13px] font-light leading-[1.8] text-white/50">
              Our work begins beneath the ground — reading the rock, tracing the wind, finding
              the exact line where a residence can sit without disturbing the ridge. From that
              discipline come heavy volumes that feel weightless, raw surfaces that hold warmth,
              and rooms that make the landscape feel closer, not farther away.
            </p>
            <div className="mt-7">
              <PillButton href="#features" tone="outline" size="md">
                Explore concept
              </PillButton>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100} className="mt-14 sm:mt-20">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <RoundArrow
                direction="prev"
                onClick={() => scrollGallery('prev')}
                label="Previous architecture image"
              />
              <RoundArrow
                direction="next"
                onClick={() => scrollGallery('next')}
                label="Next architecture image"
              />
              <span className="ml-2 hidden items-center gap-3 sm:flex">
                <span className="h-px w-8 bg-white/20" />
                <span className="micro text-white/35">SELECTED WORKS / 03</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenImage(GALLERY[active])}
              className="group hidden items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-white/35 transition-colors hover:text-white sm:flex"
            >
              View image
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-white/50">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
              </span>
            </button>
          </div>

          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="hide-scrollbar flex snap-x snap-mandatory gap-[18px] overflow-x-auto"
          >
            {GALLERY.map((item, index) => (
              <article
                key={item.id}
                data-gallery-card
                className={cn(
                  'group w-[82%] shrink-0 snap-start sm:w-[58%] lg:w-[calc((100%-18px)/2.2)]',
                  active === index && 'is-active',
                )}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-[#111]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
                    style={{ filter: 'saturate(.62) contrast(1.04) brightness(.9)' }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
                  <button
                    type="button"
                    onClick={() => onOpenImage(item)}
                    aria-label={`View ${item.title}`}
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-lg transition-all duration-500 hover:rotate-45 hover:scale-105"
                  >
                    <ArrowUpRight className="h-[16px] w-[16px]" strokeWidth={1.5} />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                    <div>
                      <p className="text-[17px] font-medium tracking-[-0.025em] text-white">
                        {item.title}
                      </p>
                      <p className="micro mt-1.5 text-white/55">{item.location}</p>
                    </div>
                    <span className="micro text-white/45">{item.year}</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                  <span className="micro text-white/35">INITIAL PROJECT STATUS: ACTIVE</span>
                  <span className="micro hidden text-white/30 sm:block">
                    {CITY.toUpperCase()}, {COUNTRY.toUpperCase()}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}