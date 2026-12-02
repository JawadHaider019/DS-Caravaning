'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import { siteContent } from '@/data/content';
import { ScrollReveal } from './ScrollReveal';
import { scrollBehavior } from '@/lib/scrollTo';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

/**
 * Maps a 0–1 scroll position onto a card index.
 *
 * Deliberately *not* "distance travelled ÷ card width": the track stops once
 * the last card is flush with the right edge, which is only about 2.6 card
 * widths of travel for five cards. Dividing by the pitch would therefore top
 * the counter out at 03 and never light the last dot. Spreading the range over
 * the whole set keeps the counter and the dots in step with the travel, and
 * guarantees 01 at the start and 05 at the end.
 */
const progressToIndex = (progress, count) => {
  if (count <= 1) return 0;
  const index = Math.round(progress * (count - 1));
  return Math.min(Math.max(index, 0), count - 1);
};

export const ProjectsSection = () => {
  const { projects } = siteContent;
  const prefersReducedMotion = usePrefersReducedMotion();

  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const trackRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll-driven mode needs room for the cards side by side, and a long
  // hijacked gesture is hostile on touch — so below lg, and whenever reduced
  // motion is requested, the original native swipe track is kept. Starts
  // false so the server-rendered markup is the native track, which is also
  // what visitors without JavaScript keep.
  const [isWide, setIsWide] = useState(false);
  const scrollDriven = isWide && !prefersReducedMotion;

  const [maxScroll, setMaxScroll] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const update = (event) => setIsWide(event.matches);

    setIsWide(mediaQuery.matches);
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  /* ---------------- scroll-driven mode ---------------- */

  // The section is made taller than the viewport by exactly the track's
  // overflow, and its inner panel is pinned. Progress therefore runs 0 → 1
  // across precisely the span in which the panel is held still: the first card
  // is on screen at 0, the last at 1, both fully visible.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxScroll]);

  // Measure how far the track overflows its viewport.
  useEffect(() => {
    if (!scrollDriven) return;

    const viewport = sliderRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () =>
      setMaxScroll(Math.max(track.scrollWidth - viewport.clientWidth, 0));

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [scrollDriven, projects.items.length]);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (!scrollDriven || maxScroll <= 0) return;

    const index = progressToIndex(progress, projects.items.length);
    setActiveIndex(index);
    setCanScrollLeft(index > 0);
    setCanScrollRight(index < projects.items.length - 1);
  });

  /**
   * The controls move the page, since page scroll is what drives the track.
   * Converts a horizontal target into the page offset that produces it.
   */
  const scrollPageToCard = useCallback(
    (index) => {
      const section = sectionRef.current;
      if (!section || maxScroll <= 0) return;

      // The pin starts at the section's top and lasts exactly maxScroll px, so
      // a 0–1 progress maps straight onto a vertical offset into it. Inverse of
      // progressToIndex, so the controls land on the value the counter shows.
      const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
      const count = projects.items.length;
      const clamped = Math.min(Math.max(index, 0), count - 1);
      const progress = count > 1 ? clamped / (count - 1) : 0;

      window.scrollTo({
        top: sectionTop + progress * maxScroll,
        behavior: scrollBehavior(),
      });
    },
    [maxScroll, projects.items.length]
  );

  /* ---------------- native mode ---------------- */

  useEffect(() => {
    if (scrollDriven) return;

    const el = sliderRef.current;
    if (!el) return;

    const checkScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      const travel = scrollWidth - clientWidth;

      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < travel - 10);
      // Same reasoning as progressToIndex: the track's own travel is shorter
      // than cards × width, so a ratio is used rather than a division by pitch.
      setActiveIndex(
        progressToIndex(travel > 0 ? scrollLeft / travel : 0, projects.items.length)
      );
    };

    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [scrollDriven, projects.items.length]);

  /* ---------------- shared control handlers ---------------- */

  /** Both modes move by card index, so the controls always agree with the counter. */
  const goToIndex = (index) => {
    if (scrollDriven) {
      scrollPageToCard(index);
      return;
    }

    const el = sliderRef.current;
    if (!el) return;

    const count = projects.items.length;
    const clamped = Math.min(Math.max(index, 0), count - 1);
    const progress = count > 1 ? clamped / (count - 1) : 0;

    el.scrollTo({
      left: progress * (el.scrollWidth - el.clientWidth),
      behavior: scrollBehavior(),
    });
  };

  const step = (direction) => goToIndex(activeIndex + direction);

  const cards = projects.items.map((project, idx) => {
    const projectLink = project.links?.[0] || {
      label: projects.buttonLabel,
      url: 'https://caravan-vermieter-bund.de',
    };

    return (
      <div
        key={project.id}
        className={`shrink-0 w-[82vw] xs:w-[320px] sm:w-[350px] md:w-[365px] max-w-[365px] flex flex-col group ${
          scrollDriven ? '' : 'snap-start'
        }`}
      >
        <article className="h-full flex flex-col justify-between rounded-[28px] bg-white border border-[#A09048]/18 hover:border-[#889028] shadow-[0_12px_32px_-16px_rgba(56,72,8,0.12)] hover:shadow-[0_20px_40px_-16px_rgba(56,72,8,0.18)] transition-all duration-300 p-4 sm:p-5">
          <div className="flex flex-col">
            {/* Standalone Rounded Photo (Fixed uniform aspect ratio) */}
            <div className="relative aspect-video w-full rounded-[22px] overflow-hidden bg-[#F4F2E6] border border-[#A09048]/15 mb-4">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#A09048]/40 font-spartan font-extrabold text-[10.5px] uppercase tracking-[0.08em] text-[#384808] shadow-xs">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Clean Typography with Uniform Heights */}
            <div className="space-y-2 px-1">
              <span className="block font-spartan font-bold text-[11px] uppercase tracking-[0.12em] text-[#889028]">
                Projekt {String(idx + 1).padStart(2, '0')}
              </span>
              {/* Same reasoning as the description below: the min-height aligns
                  cards that end at the description, but on a card with a link
                  list it just pads a one-line heading top and bottom. */}
              <h3
                className={`font-spartan font-bold text-xl sm:text-[22px] text-[#172002] leading-snug flex items-center ${
                  project.groups?.length ? '' : 'min-h-[54px]'
                }`}
              >
                {project.title}
              </h3>
              {/* The min-height keeps the CTA buttons aligned across cards that
                  end at the description. A card with a link list below it gets
                  its height from that list instead, so the floor would only
                  leave dead space above the list. */}
              <p
                className={`text-sm text-[#585828] leading-relaxed ${
                  project.groups?.length ? '' : 'min-h-[110px]'
                }`}
              >
                {project.description}
              </p>
            </div>

            {/* Optional link list — currently only the Facebook card has one.
                Rendered as wrapping chips rather than full-width rows: the row
                is `items-stretch`, so every extra pixel on this card makes all
                five taller and risks clipping inside the pinned panel. */}
            {project.groups?.length ? (
              <div className="mt-2 pt-2 px-1 border-t border-[#A09048]/20">
                {project.groupsTitle ? (
                  <h4 className="font-spartan font-bold text-[10px] uppercase tracking-[0.12em] text-[#889028] mb-1">
                    {project.groupsTitle}
                  </h4>
                ) : null}

                <ul className="list-none m-0 p-0 flex flex-wrap gap-1">
                  {project.groups.map((group) => (
                    <li key={group.url}>
                      <a
                        href={group.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={group.note ? `${group.label} — ${group.note}` : group.label}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-[#A09048]/30 bg-[#F4F2E6]/60 hover:bg-[#384808] hover:border-[#384808] text-[11px] font-semibold leading-none text-[#384808] hover:text-white transition-colors"
                      >
                        <span>{group.label}</span>
                        {/* Note sits inside its chip rather than on a footnote
                            line, which would cost another ~20px of card height. */}
                        {group.note ? (
                          <span className="font-normal opacity-70">· {group.note}</span>
                        ) : null}
                        <ArrowUpRight size={10} className="shrink-0 opacity-70" />
                        <span className="sr-only"> (öffnet in neuem Tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Action Link (100% Identical Button on All Cards) */}
          <div className="pt-4 px-1 mt-auto">
            <a
              href={projectLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-3 h-11 px-5 rounded-full bg-[#384808] hover:bg-[#2D3A06] text-white font-spartan font-bold text-xs sm:text-[13px] tracking-wide transition-all group/btn w-full shadow-xs hover:shadow-md cursor-pointer"
            >
              <span>{projectLink.label || projects.buttonLabel}</span>
              <span className="sr-only"> (öffnet in neuem Tab)</span>
              <span className="w-7 h-7 rounded-full bg-[#A09048] group-hover/btn:bg-[#889028] text-white flex items-center justify-center transition-colors shrink-0">
                <ArrowUpRight size={14} />
              </span>
            </a>
          </div>
        </article>
      </div>
    );
  });

  return (
    <section
      id="projekte"
      ref={sectionRef}
      className={`relative bg-[#FFFFFF] w-full max-w-full ${
        scrollDriven ? '' : 'py-14 sm:py-20 lg:py-24 overflow-hidden'
      }`}
      // Extra height = the track's overflow, so the pin lasts exactly as long
      // as the cards need to travel.
      style={scrollDriven ? { height: `calc(100vh + ${maxScroll}px)` } : undefined}
    >
      <div
        className={
          scrollDriven
            ? 'sticky top-0 h-screen flex items-center overflow-hidden'
            : ''
        }
      >
      {/* Padding is trimmed while pinned so the panel fits a laptop viewport. */}
      <div className={`w-full max-w-full px-4 sm:px-6 lg:px-10 xl:px-12 ${scrollDriven ? 'py-8' : ''}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start w-full max-w-full">
          {/* LEFT COLUMN: Heading, Intro Text & Slider Controls */}
          <ScrollReveal
            direction="up"
            distance={26}
            duration={0.65}
            className={`w-full max-w-full lg:col-span-4 xl:col-span-4 ${
              scrollDriven ? '' : 'lg:sticky lg:top-28'
            }`}
          >
            <div className="flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="tech-tag">{projects.tag}</span>
                <h2 className="font-spartan text-[28px] sm:text-4xl lg:text-[46px] xl:text-[50px] font-black uppercase text-[#384808] leading-[1.05] tracking-tight break-words">
                  Unsere{' '}
                  <span className="text-[#889028]">
                    Projekte<span className="text-[#A09048]">.</span>
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#585828] leading-relaxed max-w-md">
                  {projects.intro}
                </p>
              </div>

              {/* Slider Navigation & Counter */}
              <div className="pt-2 sm:pt-4 flex flex-col gap-4 border-t border-[#A09048]/20">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="font-spartan font-black text-xl text-[#384808]">
                      {String(activeIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-[#A09048] font-bold">/</span>
                    <span className="text-xs font-spartan font-bold text-[#889028] uppercase tracking-wider">
                      {String(projects.items.length).padStart(2, '0')} Projekte
                    </span>
                  </div>

                  {/* Prev / Next Circular Arrows */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      disabled={!canScrollLeft}
                      aria-label="Vorheriges Projekt"
                      className="w-11 h-11 rounded-full border border-[#A09048]/35 bg-white text-[#384808] hover:bg-[#384808] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-xs flex items-center justify-center cursor-pointer"
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      disabled={!canScrollRight}
                      aria-label="Nächstes Projekt"
                      className="w-11 h-11 rounded-full bg-[#384808] text-white hover:bg-[#2D3A06] disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-md flex items-center justify-center cursor-pointer"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>

                {/* Interactive Slider Dots */}
                <div className="flex items-center gap-2">
                  {projects.items.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => goToIndex(i)}
                      aria-label={`Gehe zu Projekt ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeIndex === i
                          ? 'w-8 bg-[#384808]'
                          : 'w-2 bg-[#A09048]/35 hover:bg-[#A09048]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT COLUMN: Slider Track of Cards with Scroll Reveal */}
          <ScrollReveal direction="up" delay={0.14} distance={30} duration={0.7} className="lg:col-span-8 xl:col-span-8 min-w-0 w-full max-w-full relative overflow-hidden">
            <div className="w-full relative overflow-hidden">
              {scrollDriven ? (
                // Page scroll drives the track, so native horizontal scrolling
                // is switched off here to avoid two inputs fighting over it.
                <div ref={sliderRef} className="w-full max-w-full overflow-hidden pb-6 pt-1 px-1">
                  <motion.div
                    ref={trackRef}
                    style={{ x }}
                    className="flex items-stretch gap-4 sm:gap-6 will-change-transform"
                  >
                    {cards}
                  </motion.div>
                </div>
              ) : (
                <div
                  ref={sliderRef}
                  className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto scroll-smooth pb-6 pt-1 px-1 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory w-full max-w-full"
                >
                  {cards}
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
      </div>
    </section>
  );
};
