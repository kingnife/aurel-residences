import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Compass,
  MapPin,
  RotateCcw,
  Waves,
} from 'lucide-react';
import { FILTERS, IMG, UNITS } from '../data';
import { PillButton, Reveal, cn } from '../components/Primitives';

const DEFAULTS = {
  location: 'All locations',
  landscape: 'All terrain',
  elevation: 'All elevations',
  privacy: 'All tiers',
};

const FIELD_LABELS = {
  location: 'LOCATION',
  landscape: 'LANDSCAPE TYPE',
  elevation: 'ELEVATION / VIEW',
  privacy: 'PRIVACY TIER',
};

function matches(unit, filters) {
  if (filters.location !== 'All locations' && unit.location !== filters.location) return false;
  if (filters.landscape !== 'All terrain' && unit.landscape !== filters.landscape) return false;
  if (filters.privacy !== 'All tiers' && unit.privacy !== filters.privacy) return false;
  if (filters.elevation === 'Below 500 m' && unit.elevation >= 500) return false;
  if (
    filters.elevation === '500–600 m' &&
    (unit.elevation < 500 || unit.elevation > 600)
  ) {
    return false;
  }
  if (filters.elevation === 'Above 600 m' && unit.elevation <= 600) return false;
  return true;
}

const CONTOURS = [
  'M90 430C148 348 219 323 302 342s164 3 219-58 132-31 168 26 39 142-8 196-126 64-209 87-171 31-239 2-92-101-143-165Z',
  'M126 414C181 344 241 324 314 342s150 6 203-48 116-24 147 25 30 128-13 176-117 57-192 78-157 28-219 1-63-95-114-160Z',
  'M174 396C221 340 269 325 330 341s136 11 183-39 98-15 124 22 20 111-19 154-105 50-174 68-142 25-198 1-25-88-72-151Z',
  'M228 383C267 342 302 331 348 342s119 17 159-26 78-7 99 24 11 91-23 127-91 42-152 58-124 21-175 0-7-77-27-142Z',
  'M290 371C321 340 345 334 376 341s98 20 129-15 59 2 73 25 2 72-26 102-73 35-124 49-105 16-148-1-1-64-11-130Z',
  'M344 360C366 339 383 335 404 340s75 22 100-5 42 12 49 29-5 52-28 74-56 26-95 36-84 11-119-1 21-51 33-113Z',
];

export default function Finder() {
  const [filters, setFilters] = useState(DEFAULTS);
  const [applied, setApplied] = useState(DEFAULTS);
  const [selectedId, setSelectedId] = useState(UNITS[0].id);

  const results = useMemo(() => UNITS.filter((unit) => matches(unit, applied)), [applied]);
  const selected = results.find((unit) => unit.id === selectedId) || results[0] || null;
  const previews = results.filter((unit) => unit.id !== selected?.id).slice(0, 2);
  const points = results.map((unit) => `${(unit.x / 100) * 800},${(unit.y / 100) * 700}`).join(' ');

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const matched = UNITS.filter((unit) => matches(unit, filters));
    setApplied(filters);
    setSelectedId(matched[0]?.id ?? null);
  };

  const reset = () => {
    setFilters(DEFAULTS);
    setApplied(DEFAULTS);
    setSelectedId(UNITS[0].id);
  };

  return (
    <section id="location" className="relative overflow-hidden bg-ink py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <Reveal>
          <div className="rounded-[28px] border border-white/10 bg-[#0d0d0d] p-2 sm:p-3">
            <div className="grid overflow-hidden rounded-[22px] lg:grid-cols-[0.86fr_1.14fr]">
              <div className="relative flex flex-col bg-alabaster p-6 text-ink sm:p-9 lg:p-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15">
                  <Waves className="h-[18px] w-[18px]" strokeWidth={1.3} />
                </span>
                <p className="mt-8 text-[9px] uppercase tracking-[0.2em] text-black/40">
                  TAILOR THE SEARCH / PRIVATE PROPERTY FINDER
                </p>
                <h2 className="display display-gradient-light mt-4 text-[clamp(3.4rem,5.9vw,6.3rem)] uppercase">
                  Find your
                  <br />
                  isolation
                </h2>
                <p className="mt-5 max-w-[380px] text-[12px] font-light leading-[1.75] text-black/50">
                  Filter by terrain, altitude and the degree of seclusion you require. Each match
                  is a private plot with its own approach road and sightline.
                </p>

                <form onSubmit={onSubmit} className="mt-8">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    {Object.keys(DEFAULTS).map((key) => (
                      <label key={key} className="block">
                        <span className="mb-2 block text-[8.5px] uppercase tracking-[0.17em] text-black/40">
                          {FIELD_LABELS[key]}
                        </span>
                        <span className="relative block">
                          <select
                            name={key}
                            value={filters[key]}
                            onChange={(event) => updateFilter(key, event.target.value)}
                            className="select-pill"
                            aria-label={FIELD_LABELS[key]}
                          >
                            {FILTERS[key].map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-black/40"
                            strokeWidth={1.5}
                          />
                        </span>
                      </label>
                    ))}
                  </div>

                  <div className="mt-5">
                    <PillButton type="submit" tone="dark" size="lg" className="w-full">
                      Find my residence
                    </PillButton>
                  </div>
                </form>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-black/10 pt-5">
                  <div>
                    <p className="text-[8.5px] uppercase tracking-[0.17em] text-black/35">
                      Available now
                    </p>
                    <p className="mt-1 font-display text-sm tracking-[-0.02em] text-black/70">
                      {String(results.length).padStart(2, '0')} of {String(UNITS.length).padStart(2, '0')} residences
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={reset}
                    className="flex items-center gap-2 text-[8.5px] uppercase tracking-[0.16em] text-black/40 transition-colors hover:text-black"
                  >
                    <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                    Reset
                  </button>
                </div>
              </div>

              <div className="relative min-h-[560px] overflow-hidden bg-[#0a1210] sm:min-h-[620px] lg:min-h-[710px]">
                <img
                  src={IMG.mapTerrain}
                  alt="Dark aerial terrain of the Guzape and Katampe hills."
                  className="absolute inset-0 h-full w-full object-cover opacity-60"
                  style={{
                    filter: 'grayscale(1) brightness(.52) contrast(1.18)',
                  }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#06110d]/55" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_52%,rgba(133,190,159,0.13),transparent_58%)]" />

                <svg
                  viewBox="0 0 800 700"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <g fill="none" stroke="rgba(198,225,210,0.14)" strokeWidth="0.8">
                    {CONTOURS.map((path, index) => (
                      <path key={path} d={path} opacity={1 - index * 0.08} />
                    ))}
                  </g>
                  <g fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="0.7">
                    <path d="M0 232C167 246 282 188 401 210s262 86 399 52" />
                    <path d="M0 474C148 455 301 500 425 471s244-24 375 4" />
                    <path d="M180 0C201 171 168 307 197 446s35 173 21 254" />
                    <path d="M602 0c-19 136 23 284 5 409s-12 193 8 291" />
                  </g>
                  {results.length > 1 && (
                    <>
                      <polyline
                        points={points}
                        fill="none"
                        stroke="rgba(179,230,202,0.55)"
                        strokeWidth="1"
                        strokeDasharray="5 8"
                        style={{ filter: 'drop-shadow(0 0 5px rgba(160,235,195,0.65))' }}
                      />
                      {results.map((unit) => (
                        <circle
                          key={unit.id}
                          cx={(unit.x / 100) * 800}
                          cy={(unit.y / 100) * 700}
                          r="2"
                          fill="rgba(208,255,231,0.9)"
                        />
                      ))}
                    </>
                  )}
                </svg>

                <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-[8.5px] uppercase tracking-[0.2em] text-white/45">
                      AUREL TOPOGRAPHY / GUZAPE — KATAMPE
                    </p>
                    <p className="mt-1.5 font-display text-[15px] tracking-[-0.02em] text-white/75">
                      {results.length
                        ? `${String(results.length).padStart(2, '0')} private plots shown`
                        : 'No plots match this search'}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/20 text-white/50 backdrop-blur-sm">
                    <Compass className="h-4 w-4" strokeWidth={1.3} />
                  </span>
                </div>

                {results.map((unit) => {
                  const isSelected = selected?.id === unit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setSelectedId(unit.id)}
                      aria-label={`Select ${unit.name}, ${unit.zone}`}
                      aria-pressed={isSelected}
                      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${unit.x}%`, top: `${unit.y}%` }}
                    >
                      <span className="relative flex h-12 w-12 items-center justify-center">
                        <span
                          className={cn(
                            'absolute rounded-full border transition-all duration-500',
                            isSelected
                              ? 'h-11 w-11 animate-ping border-[#d9c3a2]/40 bg-[#d9c3a2]/10'
                              : 'h-8 w-8 border-white/20',
                          )}
                        />
                        <span
                          className={cn(
                            'relative flex h-6 w-6 items-center justify-center rounded-full border text-[8px] font-medium tracking-[0.06em] transition-all duration-500',
                            isSelected
                              ? 'scale-110 border-[#f0dcc0] bg-[#f0dcc0] text-[#130f0a] shadow-[0_0_26px_rgba(240,220,192,0.7)]'
                              : 'border-white/50 bg-black/40 text-white/70 backdrop-blur-md group-hover:border-white group-hover:bg-white group-hover:text-ink',
                          )}
                        >
                          {unit.index}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'absolute left-1/2 top-[calc(100%+2px)] -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.18em] transition-colors',
                          isSelected ? 'text-[#f0dcc0]' : 'text-white/45 group-hover:text-white/80',
                        )}
                      >
                        {unit.name}
                      </span>
                    </button>
                  );
                })}

                {previews.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setSelectedId(previews[0].id)}
                      className="group absolute left-[4%] top-[15%] z-20 hidden w-[158px] overflow-hidden rounded-[12px] border border-white/15 bg-black/40 p-1.5 text-left backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-white/40 md:block"
                      aria-label={`Preview ${previews[0].name}`}
                    >
                      <div className="relative h-[82px] overflow-hidden rounded-[8px]">
                        <img
                          src={previews[0].image}
                          alt={previews[0].name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span className="absolute left-2 top-2 rounded-full bg-black/60 px-1.5 py-0.5 text-[7px] uppercase tracking-[0.15em] text-white/75 backdrop-blur-sm">
                          {previews[0].elevation} M
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-1 pb-0.5 pt-2">
                        <span className="font-display text-[11px] tracking-[0.02em] text-white">
                          {previews[0].name}
                        </span>
                        <ArrowUpRight className="h-3 w-3 text-white/45" strokeWidth={1.4} />
                      </div>
                    </button>

                    {previews[1] && (
                      <button
                        type="button"
                        onClick={() => setSelectedId(previews[1].id)}
                        className="group absolute right-[4%] top-[28%] z-20 hidden w-[148px] overflow-hidden rounded-[12px] border border-white/15 bg-black/40 p-1.5 text-left backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-white/40 md:block"
                        aria-label={`Preview ${previews[1].name}`}
                      >
                        <div className="relative h-[74px] overflow-hidden rounded-[8px]">
                          <img
                            src={previews[1].image}
                            alt={previews[1].name}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex items-center justify-between px-1 pb-0.5 pt-2">
                          <span className="font-display text-[11px] tracking-[0.02em] text-white">
                            {previews[1].name}
                          </span>
                          <ArrowUpRight className="h-3 w-3 text-white/45" strokeWidth={1.4} />
                        </div>
                      </button>
                    )}
                  </>
                )}

                {selected && (
                  <div className="absolute inset-x-3 bottom-3 z-30 rounded-[16px] border border-white/15 bg-[#0c1411]/80 p-2.5 backdrop-blur-2xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[330px]">
                    <div className="flex gap-3">
                      <div className="h-[92px] w-[82px] shrink-0 overflow-hidden rounded-[10px]">
                        <img
                          src={selected.image}
                          alt={selected.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0 flex-1 py-1">
                        <p className="text-[8px] uppercase tracking-[0.17em] text-white/40">
                          {selected.zone} / ELEV. {selected.elevation} M
                        </p>
                        <p className="mt-1.5 font-display text-[23px] uppercase leading-none tracking-[-0.045em] text-white">
                          {selected.name}
                        </p>
                        <p className="mt-2 flex items-center gap-1.5 text-[9px] text-white/45">
                          <MapPin className="h-3 w-3" strokeWidth={1.4} />
                          {selected.privacy} / {selected.landscape}
                        </p>
                        <div className="mt-2.5 flex items-center gap-3 text-[8.5px] uppercase tracking-[0.13em] text-white/40">
                          <span>{selected.area}</span>
                          <span className="h-2.5 w-px bg-white/15" />
                          <span>{selected.beds} beds</span>
                        </div>
                      </div>
                    </div>
                    <a
                      href="#consultation"
                      className="mt-2.5 flex items-center justify-between rounded-full bg-white px-4 py-2.5 text-[8.5px] font-medium uppercase tracking-[0.15em] text-ink transition-colors hover:bg-[#e5e5e5]"
                    >
                      Request residence details
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </div>
                )}

                {!results.length && (
                  <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                      <MapPin className="h-4 w-4 text-white/50" strokeWidth={1.3} />
                    </span>
                    <p className="mt-4 font-display text-2xl tracking-[-0.04em] text-white">
                      No residence matches.
                    </p>
                    <p className="mt-2 max-w-[280px] text-[11px] font-light leading-relaxed text-white/45">
                      Broaden your terrain or privacy preferences, or speak with our residence
                      curator for an off-market plot.
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-5 flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[9px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:bg-white hover:text-ink"
                    >
                      <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                      Reset search
                    </button>
                  </div>
                )}

                <div className="absolute bottom-4 right-4 z-10 hidden text-right lg:block">
                  <p className="text-[8px] uppercase tracking-[0.18em] text-white/30">
                    05°12&apos;14&quot;N / 07°29&apos;03&quot;E
                  </p>
                  <p className="mt-1 text-[8px] uppercase tracking-[0.18em] text-white/20">
                    CONTOUR INTERVAL 10 M
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}