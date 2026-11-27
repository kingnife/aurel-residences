import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Camera,
  Check,
  Play,
} from 'lucide-react';
import {
  ADDRESS,
  BRAND,
  EMAIL,
  LOCATION,
  NAV_LINKS,
  PHONE,
} from '../data';
import { Logo, Reveal, cn } from '../components/Primitives';

const contactLinks = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Camera },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Briefcase },
  { label: 'YouTube', href: 'https://youtube.com', icon: Play },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="shell">
        <Reveal>
          <div className="grid gap-9 border-b border-white/10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20 lg:py-20">
            <div>
              <span className="micro text-white/35">NEWSLETTER / QUARTERLY DISPATCH</span>
              <h2 className="mt-4 font-display text-[clamp(2.3rem,4.5vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.05em] text-white">
                Let&apos;s keep in touch.
              </h2>
              <p className="mt-3 max-w-[430px] text-[12px] font-light leading-[1.7] text-white/40">
                Documenting the future of modern living — material studies, construction notes and
                private release announcements. Four times a year, no more.
              </p>
            </div>

            <div>
              {subscribed ? (
                <div className="flex items-center gap-4 border-b border-white/20 pb-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                    <Check className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="text-[13px] text-white">You&apos;re on the list.</p>
                    <p className="mt-1 text-[10px] font-light text-white/35">
                      A confirmation has been sent to {email}.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={subscribe}>
                  <label htmlFor="footer-email" className="micro block text-white/35">
                    YOUR EMAIL ADDRESS
                  </label>
                  <div className="mt-2 flex items-end gap-3 border-b border-white/20 transition-colors focus-within:border-white/70">
                    <input
                      id="footer-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@domain.com"
                      className="w-full bg-transparent pb-4 pt-3 text-[17px] font-light text-white placeholder:text-white/25 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to the newsletter"
                      className="group mb-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 hover:rotate-45 hover:scale-105"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>
                  <p className="mt-3 text-[8.5px] uppercase tracking-[0.16em] text-white/20">
                    By subscribing you agree to our quiet approach to communication.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid gap-5 py-12 sm:grid-cols-4 sm:items-center sm:gap-8 lg:py-16">
            <div className="sm:col-span-3">
              <a
                href="#home"
                aria-label={`${BRAND} — back to top`}
                className="block w-fit"
              >
                <span className="display bg-gradient-to-b from-white via-[#8f8f8f] to-[#2b2b2b] bg-clip-text text-[clamp(5.5rem,22vw,24rem)] uppercase leading-[0.8] tracking-[-0.085em] text-transparent">
                  {BRAND}
                </span>
              </a>
            </div>
            <div className="flex flex-col items-start gap-4 sm:items-end">
              <span className="micro text-right leading-[1.8] text-white/30">
                {LOCATION.toUpperCase()}
                <br />
                EST. 2019
              </span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-white/40 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white/60">
                  <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
                Back to top
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-10 border-t border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-[240px] text-[11px] font-light leading-[1.75] text-white/35">
              Monolithic residences carved into the hills of Abuja. Four homes, one quiet
              agreement with the land.
            </p>
            <p className="mt-6 text-[9px] uppercase tracking-[0.16em] text-white/20">
              © 2026 {BRAND}. All rights reserved.
            </p>
          </div>

          <div>
            <p className="micro text-white/35">MENU</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-white/55 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" strokeWidth={1.4} />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#consultation"
                  className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-white/55 transition-colors hover:text-white"
                >
                  CONTACT
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" strokeWidth={1.4} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="micro text-white/35">CONTACT US</p>
            <div className="mt-5 space-y-2">
              <a
                href={`mailto:${EMAIL}`}
                className="block text-[12px] font-light text-white/60 transition-colors hover:text-white"
              >
                {EMAIL}
              </a>
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="block text-[12px] font-light text-white/60 transition-colors hover:text-white"
              >
                {PHONE}
              </a>
            </div>
            <div className="mt-6 flex gap-2">
              {contactLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${BRAND} on ${label}`}
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/45 transition-all duration-300',
                    'hover:border-white hover:bg-white hover:text-ink',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="micro text-white/35">VISIT US</p>
            <p className="mt-5 max-w-[210px] text-[12px] font-light leading-[1.7] text-white/55">
              {ADDRESS}
            </p>
            <p className="mt-4 text-[9px] uppercase leading-[1.7] tracking-[0.15em] text-white/25">
              MON — FRI / 09:00 — 18:00
              <br />
              SATURDAY / BY APPOINTMENT
            </p>
            <a
              href="https://maps.google.com/?q=Katampe+Extension,+Abuja"
              target="_blank"
              rel="noreferrer"
              className="group mt-5 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.17em] text-white/40 transition-colors hover:text-white"
            >
              Get directions
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white/60">
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="micro text-white/20">
            DESIGNED IN ABUJA / DOCUMENTED FOR THE NEXT CENTURY
          </span>
          <div className="flex items-center gap-5">
            <a href="#about" className="micro text-white/25 transition-colors hover:text-white">
              PRIVACY
            </a>
            <a href="#about" className="micro text-white/25 transition-colors hover:text-white">
              TERMS
            </a>
            <span className="micro text-white/20">05°12&apos;N / 07°29&apos;E</span>
          </div>
        </div>
      </div>
    </footer>
  );
}