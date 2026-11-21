'use client';

import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { siteContent } from '@/data/content';
import { ScrollReveal } from './ScrollReveal';

export const ProjectsSection = () => {
  const { projects } = siteContent;
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const cardWidth = 360;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(index, 0), projects.items.length - 1));
  };

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [projects.items.length]);

  const scroll = (direction) => {
    if (!sliderRef.current) return;
    const { clientWidth } = sliderRef.current;
    const scrollAmount = clientWidth > 768 ? 380 : 320;
    sliderRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const scrollToIndex = (index) => {
    if (!sliderRef.current) return;
    const cardWidth = 380;
    sliderRef.current.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projekte" className="py-14 sm:py-20 lg:py-24 bg-[#FFFFFF] w-full max-w-full overflow-hidden">
      <div className="w-full max-w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start w-full max-w-full">
          {/* LEFT COLUMN: Heading, Intro Text & Slider Controls */}
          <ScrollReveal direction="up" distance={26} duration={0.65} className="w-full max-w-full lg:col-span-4 xl:col-span-4 lg:sticky lg:top-28">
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
                      onClick={() => scroll('left')}
                      disabled={!canScrollLeft}
                      aria-label="Vorheriges Projekt"
                      className="w-11 h-11 rounded-full border border-[#A09048]/35 bg-white text-[#384808] hover:bg-[#384808] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-xs flex items-center justify-center cursor-pointer"
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => scroll('right')}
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
                      onClick={() => scrollToIndex(i)}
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
              <div
                ref={sliderRef}
                className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto scroll-smooth pb-6 pt-1 px-1 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory w-full max-w-full"
              >
                {projects.items.map((project, idx) => {
                  const projectLink = project.links?.[0] || {
                    label: projects.buttonLabel,
                    url: 'https://caravan-vermieter-bund.de',
                  };

                  return (
                    <div
                      key={project.id}
                      className="snap-start shrink-0 w-[82vw] xs:w-[320px] sm:w-[350px] md:w-[365px] max-w-[365px] flex flex-col group"
                    >
                      <article className="h-full flex flex-col justify-between rounded-[28px] bg-white border border-[#A09048]/18 hover:border-[#889028] shadow-[0_12px_32px_-16px_rgba(56,72,8,0.12)] hover:shadow-[0_20px_40px_-16px_rgba(56,72,8,0.18)] transition-all duration-300 p-4 sm:p-5">
                        <div className="flex flex-col">
                          {/* Standalone Rounded Photo (Fixed uniform aspect ratio) */}
                          <div className="relative aspect-[4/3] w-full rounded-[22px] overflow-hidden bg-[#F4F2E6] border border-[#A09048]/15 mb-4">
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
                            <h3 className="font-spartan font-bold text-xl sm:text-[22px] text-[#172002] leading-snug min-h-[54px] flex items-center">
                              {project.title}
                            </h3>
                            <p className="text-sm text-[#585828] leading-relaxed min-h-[110px]">
                              {project.description}
                            </p>
                          </div>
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
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
