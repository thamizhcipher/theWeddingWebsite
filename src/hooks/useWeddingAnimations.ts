import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export function useWeddingAnimations(onFilmChange?: (index: number) => void, rsvpSubmitted = false) {
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      return undefined;
    }

    const cleanup: Array<() => void> = [];
    const splits: SplitText[] = [];

    const context = gsap.context(() => {
      gsap.set('[data-hero-copy]', { opacity: 0, y: 46 });
      gsap.set('[data-nav]', { opacity: 0, y: -18 });
      gsap.set('[data-hero-photo]', { clipPath: 'inset(8% 8% 8% 8%)', scale: 1.08 });
      gsap.set('[data-cursor], [data-cursor-ribbon]', { xPercent: -50, yPercent: -50, opacity: 0 });
      gsap.set('[data-curtain-text]', { opacity: 1, y: 0, clearProps: 'transform' });

      const curtainSplit = SplitText.create('[data-curtain-text]', { type: 'chars', mask: 'chars' });
      const heroSplit = SplitText.create('[data-hero-title]', { type: 'words,chars', mask: 'chars' });
      splits.push(curtainSplit, heroSplit);

      gsap.set(curtainSplit.chars, { yPercent: 120, opacity: 0, rotateX: -60 });
      gsap.set(heroSplit.chars, { yPercent: 110, opacity: 0, rotateX: -80 });

      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
      intro
        .to(curtainSplit.chars, { yPercent: 0, opacity: 1, rotateX: 0, duration: 0.9, stagger: 0.028 })
        .to('.intro-curtain', { yPercent: -100, duration: 1.1, delay: 0.28 })
        .to('[data-hero-photo]', { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.25 }, '-=0.65')
        .to(heroSplit.chars, { yPercent: 0, opacity: 1, rotateX: 0, duration: 0.86, stagger: 0.026 }, '-=0.82')
        .to('[data-hero-copy]', { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, '-=0.72')
        .to('[data-nav]', { opacity: 1, y: 0, duration: 0.65 }, '-=0.5');

      let canReplayIntro = false;
      ScrollTrigger.create({
        trigger: '.story',
        start: 'top 70%',
        onEnter: () => {
          canReplayIntro = true;
        },
      });

      ScrollTrigger.create({
        trigger: '.hero',
        start: 'top top',
        end: 'bottom 35%',
        onEnterBack: () => {
          if (!canReplayIntro) return;
          canReplayIntro = false;
          gsap.timeline({ defaults: { ease: 'power3.inOut' } })
            .set('.intro-curtain', { yPercent: -100 })
            .set(curtainSplit.chars, { yPercent: 0, opacity: 1, rotateX: 0 })
            .to('.intro-curtain', { yPercent: 0, duration: 0.44 })
            .to('.intro-curtain', { yPercent: -100, duration: 0.86, delay: 0.16 });
        },
      });

      gsap.to('[data-progress]', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });

      ['.film-journey', '.rsvp'].forEach((selector) => {
        ScrollTrigger.create({
          trigger: selector,
          start: 'top 72%',
          end: 'bottom 28%',
          onEnter: () => gsap.to('.sticky-cta', { autoAlpha: 0.38, scale: 0.9, duration: 0.24 }),
          onEnterBack: () => gsap.to('.sticky-cta', { autoAlpha: 0.38, scale: 0.9, duration: 0.24 }),
          onLeave: () => gsap.to('.sticky-cta', { autoAlpha: 1, scale: 1, duration: 0.24 }),
          onLeaveBack: () => gsap.to('.sticky-cta', { autoAlpha: 1, scale: 1, duration: 0.24 }),
        });
      });

      const navTimeline = gsap.timeline({ paused: true }).to('[data-nav]', {
        scale: 0.96,
        backgroundColor: 'rgba(251, 250, 245, 0.78)',
        boxShadow: '0 12px 40px rgba(13, 26, 22, 0.12)',
        duration: 0.25,
      });

      ScrollTrigger.create({
        start: 120,
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (self.direction === 1 && self.scroll() > 420) {
            gsap.to('[data-nav]', { y: -80, opacity: 0, duration: 0.32, ease: 'power2.out' });
          } else {
            gsap.to('[data-nav]', { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out' });
          }
          if (self.scroll() > 80) navTimeline.play();
          else navTimeline.reverse();
        },
      });

      const cursorX = gsap.quickTo('[data-cursor]', 'x', { duration: 0.3, ease: 'power3.out' });
      const cursorY = gsap.quickTo('[data-cursor]', 'y', { duration: 0.3, ease: 'power3.out' });
      const ribbonX = gsap.quickTo('[data-cursor-ribbon]', 'x', { duration: 0.56, ease: 'power3.out' });
      const ribbonY = gsap.quickTo('[data-cursor-ribbon]', 'y', { duration: 0.56, ease: 'power3.out' });

      const moveCursor = (event: MouseEvent) => {
        gsap.to('[data-cursor], [data-cursor-ribbon]', { opacity: 1, duration: 0.18 });
        cursorX(event.clientX);
        cursorY(event.clientY);
        ribbonX(event.clientX - 18);
        ribbonY(event.clientY + 18);
      };

      const hideCursor = () => gsap.to('[data-cursor], [data-cursor-ribbon]', { opacity: 0, duration: 0.2 });
      window.addEventListener('mousemove', moveCursor);
      window.addEventListener('mouseleave', hideCursor);
      cleanup.push(() => window.removeEventListener('mousemove', moveCursor));
      cleanup.push(() => window.removeEventListener('mouseleave', hideCursor));

      gsap.to('[data-cursor-ribbon] span', {
        rotate: 10,
        scaleX: 1.08,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.utils.toArray<HTMLElement>('a, button, input, textarea, video').forEach((element) => {
        const enter = () => gsap.to('[data-cursor]', { scale: 1.18, rotate: 10, duration: 0.24, ease: 'power2.out' });
        const leave = () => gsap.to('[data-cursor]', { scale: 1, rotate: 0, duration: 0.24, ease: 'power2.out' });
        element.addEventListener('mouseenter', enter);
        element.addEventListener('mouseleave', leave);
        cleanup.push(() => element.removeEventListener('mouseenter', enter));
        cleanup.push(() => element.removeEventListener('mouseleave', leave));
      });

      gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach((element) => {
        const onMove = (event: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          gsap.to(element, { x: x * 0.16, y: y * 0.18, duration: 0.32, ease: 'power3.out' });
        };
        const onLeave = () => gsap.to(element, { x: 0, y: 0, scale: 1, duration: 0.42, ease: 'elastic.out(1, 0.45)' });
        element.addEventListener('mousemove', onMove);
        element.addEventListener('mouseleave', onLeave);
        cleanup.push(() => element.removeEventListener('mousemove', onMove));
        cleanup.push(() => element.removeEventListener('mouseleave', onLeave));
      });

      gsap.utils.toArray<HTMLElement>('[data-split-heading]').forEach((element) => {
        const split = SplitText.create(element, { type: 'lines,words', mask: 'lines' });
        splits.push(split);
        gsap.from(split.words, {
          yPercent: 115,
          opacity: 0,
          rotateX: -55,
          transformOrigin: '50% 100%',
          duration: 0.9,
          stagger: 0.035,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 82%',
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-split-lines]').forEach((element) => {
        const split = SplitText.create(element, { type: 'lines', mask: 'lines' });
        splits.push(split);
        gsap.from(split.lines, {
          yPercent: 115,
          opacity: 0,
          duration: 0.84,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 84%',
          },
        });
      });

      gsap.to('[data-parallax]', {
        yPercent: -28,
        rotate: -1.5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero__image', {
        scale: 1.04,
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.hero__image', {
        y: -16,
        rotate: -1.2,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const heroMedia = document.querySelector<HTMLElement>('.hero__media');
      const heroImage = document.querySelector<HTMLElement>('.hero__image');
      if (heroMedia && heroImage) {
        const onHeroMove = (event: MouseEvent) => {
          const rect = heroMedia.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          gsap.to(heroImage, {
            x: x * 24,
            y: y * 18,
            rotate: x * 3,
            duration: 0.7,
            ease: 'power3.out',
          });
        };
        const onHeroLeave = () => {
          gsap.to(heroImage, { x: 0, y: 0, rotate: 0, duration: 0.9, ease: 'elastic.out(1, 0.42)' });
        };
        heroMedia.addEventListener('mousemove', onHeroMove);
        heroMedia.addEventListener('mouseleave', onHeroLeave);
        cleanup.push(() => heroMedia.removeEventListener('mousemove', onHeroMove));
        cleanup.push(() => heroMedia.removeEventListener('mouseleave', onHeroLeave));
      }

      gsap.utils.toArray<HTMLElement>('.petal').forEach((petal, index) => {
        gsap.set(petal, {
          x: `${(index * 61) % 100}vw`,
          y: gsap.utils.random(-90, 90),
          rotate: gsap.utils.random(-60, 60),
          opacity: gsap.utils.random(0.24, 0.76),
          scale: gsap.utils.random(0.45, 1.15),
        });

        gsap.to(petal, {
          y: '115vh',
          x: `+=${gsap.utils.random(-120, 120)}`,
          rotate: `+=${gsap.utils.random(180, 460)}`,
          duration: gsap.utils.random(8, 16),
          repeat: -1,
          delay: gsap.utils.random(0, 8),
          ease: 'none',
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 70,
          scale: 0.98,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 82%',
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        gsap.from(group.children, {
          opacity: 0,
          y: 52,
          rotate: 1.5,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: group,
            start: 'top 78%',
          },
        });
      });

      const track = document.querySelector<HTMLElement>('[data-timeline-track]');
      if (track) {
        const getTimelineTravel = () => {
          const viewport = document.querySelector<HTMLElement>('.timeline__viewport');
          const lastCard = track.lastElementChild as HTMLElement | null;

          if (!viewport || !lastCard) return 0;

          const viewportRect = viewport.getBoundingClientRect();
          const trackRect = track.getBoundingClientRect();
          const lastCardRect = lastCard.getBoundingClientRect();
          const leftInset = Math.max(0, trackRect.left - viewportRect.left);
          const rightInset = Math.max(24, leftInset || viewportRect.width * 0.05);
          const lastCardRightInsideViewport = lastCardRect.right - viewportRect.left;
          const visibleRightEdge = viewportRect.width - rightInset;

          return Math.max(0, lastCardRightInsideViewport - visibleRightEdge);
        };

        gsap.to(track, {
          x: () => -getTimelineTravel(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top top',
            end: () => `+=${Math.max(900, getTimelineTravel() + window.innerHeight * 0.55)}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      gsap.from('.timeline__item', {
        yPercent: 18,
        opacity: 0,
        rotate: 2,
        stagger: 0.14,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline__viewport',
          start: 'top 72%',
        },
      });

      gsap.from('.gallery__stage', {
        opacity: 0,
        y: 60,
        scale: 0.96,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.gallery__stage', start: 'top 78%' },
      });

      gsap.set('[data-film-video="0"]', { opacity: 1, scale: 1, zIndex: 1 });
      gsap.set('[data-film-video="1"]', { opacity: 0, scale: 1.04, zIndex: 2 });

      ScrollTrigger.create({
        trigger: '.film-journey',
        start: 'top top',
        end: () => `+=${Math.max(520, window.innerHeight * 0.8)}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const blend = gsap.utils.clamp(0, 1, (self.progress - 0.2) / 0.45);
          const nextIndex = blend > 0.55 ? 1 : 0;
          onFilmChange?.(nextIndex);
          gsap.set('[data-film-video="0"]', {
            opacity: 1 - blend,
            scale: 1 + blend * 0.035,
          });
          gsap.set('[data-film-video="1"]', {
            opacity: blend,
            scale: 1.04 - blend * 0.04,
          });
          gsap.to('[data-film-caption], [data-film-copy]', {
            y: nextIndex === 1 ? -4 : 0,
            duration: 0.24,
            ease: 'power2.out',
            overwrite: true,
          });
        },
      });

      gsap.from('[data-video-screen]', {
        clipPath: 'inset(10% 8% 10% 8%)',
        scale: 0.96,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.film-journey',
          start: 'top 72%',
        },
      });

      gsap.to('[data-video-screen]', {
        rotate: -1.2,
        scale: 1.03,
        ease: 'none',
        scrollTrigger: {
          trigger: '.film-journey',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });


      gsap.utils.toArray<HTMLElement>('.button, .offering, .timeline__item, .story__chips span').forEach((element) => {
        const enter = () => gsap.to(element, { y: -6, scale: 1.015, duration: 0.22, ease: 'power2.out' });
        const leave = () => gsap.to(element, { y: 0, scale: 1, duration: 0.28, ease: 'power2.out' });
        element.addEventListener('mouseenter', enter);
        element.addEventListener('mouseleave', leave);
        cleanup.push(() => element.removeEventListener('mouseenter', enter));
        cleanup.push(() => element.removeEventListener('mouseleave', leave));
      });
    });

    return () => {
      cleanup.forEach((remove) => remove());
      splits.forEach((split) => split.revert());
      context.revert();
    };
  }, [onFilmChange]);

  useLayoutEffect(() => {
    if (!rsvpSubmitted) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        '[data-rsvp-success]',
        { opacity: 0, y: 16, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
      );
      gsap.fromTo(
        '[data-rsvp-success] svg',
        { scale: 0, rotate: -45 },
        { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)', delay: 0.08 },
      );
    });

    return () => context.revert();
  }, [rsvpSubmitted]);
}






