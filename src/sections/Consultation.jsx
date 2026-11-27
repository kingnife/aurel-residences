import { useState } from 'react';
import { ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { ADDRESS, EMAIL, PHONE } from '../data';
import { IMG } from '../data';
import { PillButton, Reveal } from '../components/Primitives';

export default function Consultation() {
  const [values, setValues] = useState({ name: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const reset = () => {
    setValues({ name: '', email: '', phone: '' });
    setSubmitted(false);
  };

  return (
    <section id="consultation" className="relative overflow-hidden bg-ink pb-20 pt-20 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
      <div className="pointer-events-none absolute -top-20 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(198,163,119,0.1),transparent_65%)]" />
      <div className="shell relative">
        <Reveal>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="micro text-white/40">PRIVATE CONSULTATION / BY APPOINTMENT</span>
            <span className="micro hidden text-white/25 sm:block">RESPONSE WITHIN 24 HOURS</span>
            <span className="micro text-white/25">08</span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 xl:gap-24">
          <Reveal>
            <h2 className="display display-gradient-dark text-[clamp(3.5rem,7.1vw,7.6rem)] uppercase">
              Ready to
              <br />
              secure your
              <br />
              private
              <br />
              sanctuary?
            </h2>

            {submitted ? (
              <div className="mt-10 max-w-[590px] rounded-[20px] border border-white/15 bg-white/[0.035] p-6 backdrop-blur-sm sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink">
                  <Check className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <p className="mt-6 font-display text-2xl tracking-[-0.035em] text-white sm:text-3xl">
                  Your request has been received.
                </p>
                <p className="mt-3 max-w-[420px] text-[12.5px] font-light leading-[1.8] text-white/50">
                  Thank you{values.name ? `, ${values.name.split(' ')[0]}` : ''}. A residence
                  curator will contact you within one business day to arrange a private viewing
                  and share the full dossier.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-[9px] uppercase tracking-[0.16em] text-white/35">
                  <span className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.4} />
                    {values.email}
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.4} />
                    {values.phone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-6 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.17em] text-white/45 transition-colors hover:text-white"
                >
                  Submit another request
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-10 max-w-[590px]">
                <div className="space-y-7">
                  <label className="block">
                    <span className="micro block text-white/35">YOUR NAME</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={update('name')}
                      placeholder="Adaeze Okafor"
                      className="form-underline mt-1"
                    />
                  </label>

                  <div className="grid gap-7 sm:grid-cols-2">
                    <label className="block">
                      <span className="micro block text-white/35">YOUR EMAIL</span>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={update('email')}
                        placeholder="you@domain.com"
                        className="form-underline mt-1"
                      />
                    </label>
                    <label className="block">
                      <span className="micro block text-white/35">PHONE NUMBER</span>
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={update('phone')}
                        placeholder="+234 800 000 0000"
                        className="form-underline mt-1"
                      />
                    </label>
                  </div>
                </div>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <PillButton type="submit" tone="white" size="lg">
                    Request private consultation
                  </PillButton>
                  <p className="max-w-[190px] text-[9px] font-light leading-[1.6] text-white/30">
                    Your details remain private. No listings, no automated follow-ups.
                  </p>
                </div>
              </form>
            )}

            <div className="mt-12 grid max-w-[590px] gap-5 border-t border-white/10 pt-6 sm:grid-cols-3">
              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-center gap-2.5 text-[10px] text-white/45 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-white/30" strokeWidth={1.4} />
                {EMAIL}
              </a>
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="group flex items-center gap-2.5 text-[10px] text-white/45 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-white/30" strokeWidth={1.4} />
                {PHONE}
              </a>
              <span className="flex items-center gap-2.5 text-[10px] text-white/45">
                <MapPin className="h-3.5 w-3.5 text-white/30" strokeWidth={1.4} />
                Guzape Ridge
              </span>
            </div>
          </Reveal>

          <Reveal delay={160} className="flex flex-col">
            <div className="max-w-[410px]">
              <p className="micro text-white/35">A CONVERSATION, NOT A SALES CALL</p>
              <p className="mt-5 font-display text-[25px] font-normal leading-[1.1] tracking-[-0.04em] text-white sm:text-[30px]">
                Tell us how you want to live. We will tell you whether the ridge can hold it.
              </p>
              <p className="mt-4 text-[12.5px] font-light leading-[1.8] text-white/45">
                Viewings are held privately at the sales gallery and on site, by appointment.
                Bring your questions; we will bring the drawings, the material samples and the
                silence.
              </p>
            </div>

            <div className="group relative mt-9 overflow-hidden rounded-[24px] border border-white/10">
              <img
                src={IMG.consultation}
                alt="Warmly lit interior at dusk with timber walls, low furniture and a wide view toward the hills."
                className="h-[340px] w-full object-cover transition-transform duration-[1600ms] group-hover:scale-[1.03] sm:h-[430px] lg:h-[520px]"
                style={{ filter: 'saturate(.82) contrast(1.02)' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
              <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 backdrop-blur-md">
                <span className="text-[8px] uppercase tracking-[0.18em] text-white/60">
                  EVENING STUDY / 06:40 PM
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[8px] uppercase tracking-[0.18em] text-white/50">
                    THE SALES GALLERY
                  </p>
                  <p className="mt-1.5 max-w-[260px] text-[12px] font-light leading-[1.6] text-white/75">
                    {ADDRESS}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.4} />
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}