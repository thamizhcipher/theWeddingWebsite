import { useMemo, useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { CalendarHeart, Camera, Check, MapPin, Music, Sparkles } from 'lucide-react';
import { OptimizedImage } from './components/OptimizedImage';
import { couple, filmChapters, gallery, imageIds, moments } from './data/siteContent';
import { useWeddingAnimations } from './hooks/useWeddingAnimations';
import weddingHero from './assets/wedding-hero.webp';
import { unsplashImage } from './utils/media';

type GuestCount = '1' | '2' | '3+';

const petals = Array.from({ length: 24 }, (_, index) => index);

function App() {
  const [selectedGuestCount, setSelectedGuestCount] = useState<GuestCount>('2');
  const [submitted, setSubmitted] = useState(false);
  const [activeFilm, setActiveFilm] = useState(0);
  const [activeGallery, setActiveGallery] = useState(2); // start on center card
  const [galleryPointerStart, setGalleryPointerStart] = useState<number | null>(null);
  const galleryHoverRef = useRef<number | null>(null);
  const guestLabel = useMemo(() => {
    if (selectedGuestCount === '1') return 'one reserved seat';
    if (selectedGuestCount === '2') return 'two reserved seats';
    return 'a small party reserved';
  }, [selectedGuestCount]);

  const currentFilm = filmChapters[activeFilm];

  useWeddingAnimations(setActiveFilm, submitted);

  function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <div className="progress" aria-hidden="true">
        <span data-progress />
      </div>

      <div className="sticky-actions">
        <a 
          className="sticky-whatsapp" 
          href="https://wa.me/916383865219?text=Hi%2C%20I%20want%20a%20wedding%20website%20like%20this" 
          target="_blank" 
          rel="noopener noreferrer"
          data-magnetic
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
        <a className="sticky-cta" href="#rsvp" data-magnetic>
          RSVP
        </a>
      </div>

      <div className="cursor-rings" data-cursor aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="cursor-ribbon" data-cursor-ribbon aria-hidden="true">
        <span />
      </div>

      <div className="intro-curtain" aria-hidden="true">
        <span data-curtain-text>TheWeddingWebsite</span>
      </div>

      <nav className="site-nav" aria-label="Primary navigation" data-nav>
        <div>
          <a href="#story" data-magnetic>Story</a>
          <a href="#timeline" data-magnetic>Events</a>
          <a href="#film" data-magnetic>Film</a>
          <a href="#rsvp" data-magnetic>RSVP</a>
        </div>
      </nav>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="petal-field" aria-hidden="true">
          {petals.map((petal) => (
            <span className="petal" key={petal} />
          ))}
        </div>

        <div className="hero__media" data-hero-photo>
          <img
            src={weddingHero}
            alt="Bride and groom walking together after the ceremony"
            className="hero__image"
            width={1000}
            height={1000}
            fetchPriority="high"
            decoding="sync"
          />
          <div className="hero__date" data-parallax>
            <span>{couple.date}</span>
            <strong>{couple.location}</strong>
          </div>
        </div>

        <div className="hero__content">
          <h1 id="hero-title" data-hero-title>
            <span>Mira</span>
            <em>&</em>
            <span>Arjun</span>
          </h1>
          <p className="hero__tagline" data-hero-copy data-split-lines>
            {couple.tagline}
          </p>
          <div className="hero__actions" data-hero-copy>
            <a className="button button--primary" href="#rsvp" data-magnetic>
              Reserve Your Seat
            </a>
            <a className="button button--ghost" href="#film" data-magnetic>
              Watch the Film
            </a>
          </div>
          <div className="hero__stats" data-hero-copy aria-label="Wedding highlights">
            <span><strong>4</strong> curated events</span>
            <span><strong>86</strong> guest stories</span>
            <span><strong>1</strong> shared weekend</span>
          </div>
        </div>
      </section>

      <section className="story" id="story" aria-labelledby="story-title">
        <div className="story__copy" data-reveal>
          <p className="eyebrow">The couple</p>
          <h2 id="story-title" data-split-heading>From monsoon coffee to forever plans.</h2>
          <p data-split-lines>
            They met during a rain delay, shared one umbrella, and never stopped finding reasons to choose the scenic
            route. This weekend gathers the people who made every chapter brighter.
          </p>
          <div className="story__chips">
            <span data-magnetic><Sparkles size={18} /> Lakeside vows</span>
            <span data-magnetic><Music size={18} /> Live sangeet</span>
            <span data-magnetic><Camera size={18} /> Golden portraits</span>
          </div>
        </div>
        <div className="story__images" data-stagger data-tilt-zone>
          <OptimizedImage id={imageIds.portrait} alt="Couple smiling together" width={760} height={320} />
          <OptimizedImage id={imageIds.detail} alt="Wedding rings on a vow book" width={760} height={320} />
        </div>
      </section>

      <section className="quote-band" data-reveal>
        <p data-split-heading>For the families who made us brave, the friends who made us loud, and the love that made us home.</p>
      </section>

      <section className="timeline" id="timeline" aria-labelledby="timeline-title">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Wedding day</p>
          <h2 id="timeline-title" data-split-heading>Every moment has a place.</h2>
        </div>
        <div className="timeline__viewport">
          <div className="timeline__list" data-timeline-track>
            {moments.map((moment) => (
              <article className="timeline__item" key={moment.title} data-magnetic>
                <span>{moment.time}</span>
                <h3>{moment.title}</h3>
                <p>{moment.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery" id="gallery" aria-labelledby="gallery-title">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Gallery</p>
          <h2 id="gallery-title" data-split-heading>A visual rhythm made for sharing.</h2>
        </div>
        <div 
          className="gallery__stage"
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse') return; // mouse purely uses hover!
            setGalleryPointerStart(e.clientX);
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            if (e.pointerType === 'mouse' || galleryPointerStart === null) return;
            const diff = e.clientX - galleryPointerStart;
            if (diff > 40) setActiveGallery(i => (i - 1 + gallery.length) % gallery.length);
            else if (diff < -40) setActiveGallery(i => (i + 1) % gallery.length);
            setGalleryPointerStart(null);
            try { (e.target as HTMLElement).releasePointerCapture(e.pointerId); } catch { /* ignore capture error */ }
          }}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return; // only tracked for physical mice
            if (galleryHoverRef.current === null) {
               galleryHoverRef.current = e.clientX;
               return;
            }
            const diff = e.clientX - galleryHoverRef.current;
            if (diff > 140) {
               setActiveGallery(i => (i - 1 + gallery.length) % gallery.length);
               galleryHoverRef.current = e.clientX;
            } else if (diff < -140) {
               setActiveGallery(i => (i + 1) % gallery.length);
               galleryHoverRef.current = e.clientX;
            }
          }}
          onPointerLeave={() => {
             setGalleryPointerStart(null);
             galleryHoverRef.current = null;
          }}
          onPointerCancel={() => {
             setGalleryPointerStart(null);
             galleryHoverRef.current = null;
          }}
        >
          <div className="gallery__track">
            {gallery.map((photo, index) => {
              const offset = index - activeGallery;
              const abs = Math.abs(offset);
              const tx = offset * 290;
              const tz = -abs * 130;
              const ry = offset * -10;
              const scale = Math.max(0.56, 1 - abs * 0.13);
              const opacity = abs > 2 ? 0 : abs === 0 ? 1 : abs === 1 ? 0.88 : 0.62;
              return (
                <div
                  key={photo.id}
                  className={`gallery__card${index === activeGallery ? ' is-active' : ''}`}
                  style={{
                    backgroundImage: `url(${'src' in photo && photo.src ? photo.src : unsplashImage(photo.id, { width: 800, quality: 82 })})`,
                    transform: `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`,
                    opacity,
                    zIndex: abs > 2 ? 0 : 10 - abs,
                    pointerEvents: abs > 2 ? 'none' : 'auto',
                  }}
                  onClick={() => setActiveGallery(index)}
                  role="button"
                  tabIndex={0}
                  aria-label={photo.alt}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveGallery(index)}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="film-journey" id="film" aria-labelledby="film-title">
        <div className="film-journey__sticky">
          <div className="film-journey__copy" data-reveal>
            <p className="eyebrow">Cinematic invite</p>
            <h2 id="film-title" data-split-heading>A film that shifts as guests scroll.</h2>
            <p data-film-copy>{currentFilm.copy}</p>
            <div className="film-journey__dots" aria-label="Film chapter progress">
              {filmChapters.map((chapter, index) => (
                <span className={activeFilm === index ? 'is-active' : ''} key={chapter.title} />
              ))}
            </div>
          </div>
          <div className="film-journey__screen" data-video-screen>
            {filmChapters.map((chapter, index) => (
              <video
                className={index === 0 ? 'is-active' : ''}
                data-film-video={index}
                key={chapter.source}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={unsplashImage(chapter.poster, { width: 1280, quality: 72 })}
                aria-label={chapter.title}
              >
                <source src={chapter.source} type="video/mp4" />
              </video>
            ))}
            <div className="film-journey__caption" data-film-caption>
              <span>{currentFilm.eyebrow}</span>
              <strong>{currentFilm.title}</strong>
            </div>
          </div>
        </div>

      </section>

      <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title">
        <div className="rsvp__copy" data-reveal>
          <p className="eyebrow">RSVP</p>
          <h2 id="rsvp-title" data-split-heading>Tell us how to save your place.</h2>
          <p data-split-lines>
            The guest response stays simple, warm, and clear. Your confirmation will hold {guestLabel}.
          </p>
        </div>
        <form className="rsvp__form" onSubmit={submitRsvp} data-reveal data-rsvp-form>
          <label>
            Name
            <input name="name" type="text" placeholder="Your full name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="you@example.com" required />
          </label>
          <fieldset>
            <legend>Guests</legend>
            {(['1', '2', '3+'] as GuestCount[]).map((count) => (
              <button
                className={selectedGuestCount === count ? 'choice choice--active' : 'choice'}
                key={count}
                type="button"
                onClick={() => setSelectedGuestCount(count)}
                data-magnetic
              >
                {count}
              </button>
            ))}
          </fieldset>
          <label>
            Note
            <textarea name="note" placeholder="Song request, meal note, or a tiny blessing" />
          </label>
          <button className="button button--primary" type="submit" data-magnetic>
            Send RSVP
          </button>
          {submitted && (
            <p className="rsvp__success" role="status" data-rsvp-success>
              <Check size={18} /> RSVP saved for {guestLabel}.
            </p>
          )}
        </form>
      </section>

      <section className="whatsapp-cta" aria-labelledby="cta-title">
        <div className="whatsapp-cta__content">

          <h2 id="cta-title" className="whatsapp-cta__heading">
            Get a custom website for your event
          </h2>
          <h4 id="cta-title" className="">
            Every love story deserves more than just a card
          </h4>

          <p className="whatsapp-cta__sub">
            Turn your special day into a beautiful online experience your guests will never forget.
            Get a fully customized site for your event — photos, details, RSVP and more.
          </p>

          <p className="whatsapp-cta__tagline">
            Delivered fast. Designed to impress.
          </p>

          <a
            className="whatsapp-cta__btn"
            href="https://wa.me/916383865219?text=Hi%2C%20I%20want%20a%20wedding%20website%20like%20this"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="whatsapp-cta__icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
            </svg>

            Start a conversation on WhatsApp
          </a>

          <p className="whatsapp-cta__reassurance">
            Quick response · Personalized for your event
          </p>

        </div>
      </section>

      <footer className="site-footer" aria-labelledby="footer-title">
        <div>
          <p className="eyebrow">Venue</p>
          <h2 id="footer-title">Lakeview Manor welcomes you.</h2>
        </div>
        <p><MapPin size={18} /> Udaipur, Rajasthan</p>
        <p><CalendarHeart size={18} /> {couple.date}, guest arrival opens at 4:00 PM</p>
        <p className="site-credits" style={{ marginTop: '24px', opacity: 0.8, fontSize: '0.9rem' }}>
          Made with love ❤️ by The Events Website
        </p>
      </footer>
    </main>
  );
}

export default App;


