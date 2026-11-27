import { ArrowUpRight, Bell, Layers, Mountain, Shield } from 'lucide-react';
import { BRAND, FEATURES, IMG } from '../data';
import { PillButton, Reveal, cn } from '../components/Primitives';

const ICONS = {
  shield: Shield,
  layers: Layers,
  bell: Bell,
  mountain: Mountain,
};

const POSITIONS = {
  'left-bottom': 'lg:bottom-[7%] lg:left-0',
  'left-middle': 'lg:left-[3%] lg:top-[35%]',
  'right-top': 'lg:right-[2%] lg:top-[11%]',
  'right-bottom': 'lg:bottom-[11%] lg:right-[3%]',
};

function FeatureCard({ feature, floating = false }) {
  const Icon = ICONS[feature.icon];
  return (
    <div
      className={cn(
        'group relative w-full rounded-[18px] border border-black/[0.08] bg-white/65 p-5 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:bg-white/85',
        floating ? 'lg:absolute lg:w-[290px] xl:w-[318px] xl:p-6' : '',
        floating ? POSITIONS[feature.position] : '',
      )}
    >
      <div className="mb-5 flex items-start justify-between">
        <span className="rounded-full border border-black/15 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-black/55">
          {feature.number}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black/60 transition-colors duration-500 group-hover:border-black group-hover:bg-black group-hover:text-white">
          <Icon className="h-[15px] w-[15px]" strokeWidth={1.4} />
        </span>
      </div>
      <h4 className="font-display text-[17px] font-medium uppercase leading-none tracking-[-0.02em] text-[#141414]">
        {feature.title}
      </h4>
      <p className="mt-3 text-[11px] font-light leading-[1.7] text-black/55">
        {feature.copy}
      </p>
      <div className="mt-5 flex items-center gap-2 text-[8.5px] uppercase tracking-[0.17em] text-black/35">
        <span className="h-px w-5 bg-black/25" />
        Integrated detail
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-mist py-20 text-ink sm:py-28 lg:py-36">
      <div className="shell">
        <Reveal>
          <div className="flex items-center justify-between border-b border-black/10 pb-4">
            <span className="text-[9px] uppercase tracking-[0.18em] text-black/45">
              SECTION 02 / {BRAND} BLUEPRINT
            </span>
            <span className="hidden text-[9px] uppercase tracking-[0.18em] text-black/35 sm:block">
              ARCHITECTURE OF EVERYDAY LIFE
            </span>
            <span className="text-[9px] uppercase tracking-[0.18em] text-black/30">01 — 04</span>
          </div>

          <div className="mx-auto mt-14 max-w-[1140px] text-center sm:mt-20">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              THE RESIDENCE / CONCEIVED AS A SINGLE GESTURE
            </p>
            <h2
              className="display display-gradient-light mt-6 text-[clamp(3.3rem,11.8vw,12.6rem)] uppercase"
              style={{ fontFeatureSettings: '"ss01"' }}
            >
              Privacy meets
              <br />
              <span className="inline-flex items-center gap-4">
                convenience
                <span className="hidden h-[10px] w-[10px] rounded-full bg-black/25 sm:inline-block" />
              </span>
            </h2>
            <p className="mx-auto mt-8 max-w-[570px] text-[12px] font-light leading-[1.8] text-black/50 sm:text-[13px]">
              Two ideas held in perfect tension. A home that can vanish behind the ridge, yet
              places every necessity exactly where it should be. Nothing more, nothing missing.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mt-12 sm:mt-16 lg:mt-20 lg:h-[770px] xl:h-[820px]">
            <div className="relative mx-auto overflow-hidden rounded-[20px] bg-[#c9c6c0] sm:rounded-[24px] lg:absolute lg:inset-x-[7%] lg:inset-y-[7%]">
              <img
                src={IMG.featureElevation}
                alt="Wide elevation of the monolithic AUREL residence with deep shaded openings, timber screens and a low terrace."
                className="h-[330px] w-full object-cover sm:h-[500px] lg:h-full"
                style={{ filter: 'grayscale(1) contrast(1.08) brightness(1.02)' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#eaeaea]/35 via-transparent to-white/20" />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-black/15 bg-white/60 px-3 py-1.5 backdrop-blur-md sm:left-5 sm:top-5">
                <span className="h-1.5 w-1.5 rounded-full bg-black/50" />
                <span className="text-[8.5px] uppercase tracking-[0.18em] text-black/60">
                  East elevation / Scale 1:200
                </span>
              </div>
              <span className="absolute bottom-4 right-4 hidden text-[8.5px] uppercase tracking-[0.18em] text-black/45 sm:block">
                Board-formed concrete / Honed basalt
              </span>
            </div>

            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              <div className="pointer-events-auto h-full">
                {FEATURES.map((feature) => (
                  <FeatureCard key={feature.number} feature={feature} floating />
                ))}
              </div>
            </div>

            <div className="mt-12 flex justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-20">
              <PillButton href="#residences" tone="dark" size="lg">
                Discover more
              </PillButton>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:hidden">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.number} delay={index * 90}>
              <FeatureCard feature={feature} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
          <span className="text-[9px] uppercase tracking-[0.18em] text-black/35">
            Materials selected for 100-year exposure
          </span>
          <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-black/45">
            Download architectural brief
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-black/20">
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}