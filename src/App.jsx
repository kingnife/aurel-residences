import { useState } from 'react';
import Navbar from './components/Navbar';
import { FilmModal, Lightbox } from './components/Primitives';
import { IMG, URBAN_SLIDES } from './data';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import Features from './sections/Features';
import Lifestyle from './sections/Lifestyle';
import Spaces from './sections/Spaces';
import Finder from './sections/Finder';
import Progress from './sections/Progress';
import Consultation from './sections/Consultation';
import Footer from './sections/Footer';

const FILM = {
  title: 'AUREL — A study in solitude',
  eyebrow: 'THE MONOLITH / GUZAPE RIDGE',
  subtitle: 'Above the ordinary.',
  location: 'GUZAPE RIDGE, ABUJA',
  images: [
    {
      src: IMG.hero,
      alt: 'Cantilevered concrete and timber villa embedded into a rocky hillside.',
    },
    {
      src: IMG.constructionDusk,
      alt: 'Concrete residence under construction against a dramatic dusk sky.',
    },
    {
      src: URBAN_SLIDES[0].image,
      alt: 'A long minimalist pavilion opening onto a planted courtyard.',
    },
    {
      src: IMG.consultation,
      alt: 'Warmly lit interior at dusk with timber walls and a wide view toward the hills.',
    },
  ],
};

export default function App() {
  const [filmOpen, setFilmOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(null);

  return (
    <>
      <a
        href="#about"
        className="sr-only z-[120] rounded-full bg-white px-5 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero onPlay={() => setFilmOpen(true)} />
        <Intro onOpenImage={setActiveImage} />
        <Features />
        <Lifestyle onPlay={() => setFilmOpen(true)} />
        <Spaces />
        <Finder />
        <Progress onPlay={() => setFilmOpen(true)} />
        <Consultation />
      </main>

      <Footer />

      <div className="grain" aria-hidden="true" />

      {filmOpen && <FilmModal film={FILM} onClose={() => setFilmOpen(false)} />}
      {activeImage && (
        <Lightbox item={activeImage} onClose={() => setActiveImage(null)} />
      )}
    </>
  );
}