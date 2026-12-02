'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Mail, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { siteContent } from '@/data/content';
import { composeLinkProps, isComposeExternal } from '@/lib/email';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { scrollToElement } from '@/lib/scrollTo';

export const HeroSection = () => {
  const { hero, company, navigation } = siteContent;
  const composeProps = composeLinkProps();
  const composeExternal = isComposeExternal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const { containerRef } = useFocusTrap(mobileMenuOpen);
  const prefersReducedMotion = usePrefersReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 28, stiffness: 130, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const imgX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const imgY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    const onScroll = () => setShowStickyNav(window.scrollY > 120);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseMove = (e) => {
    // The parallax is driven by motion values rather than an `animate` prop,
    // so MotionConfig's reducedMotion setting does not reach it — guard here.
    if (prefersReducedMotion) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // If the preference is switched on mid-session, settle the parallax back to centre.
  useEffect(() => {
    if (prefersReducedMotion) {
      mouseX.set(0);
      mouseY.set(0);
    }
  }, [prefersReducedMotion, mouseX, mouseY]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    scrollToElement(id);
  };

  return (
    <>
      {/* Sticky Floating Header when scrolled past Hero */}
      <AnimatePresence>
        {showStickyNav && (
          <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#A09048]/25 shadow-[0_6px_28px_-10px_rgba(56,72,8,0.14)] py-2.5"
          >
            <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex items-center justify-between gap-3">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('top');
                }}
                className="flex items-center shrink-0"
                aria-label={`${company.name} — Zur Startseite`}
              >
                <img
                  src={siteContent.footer.cvbLogo}
                  alt={siteContent.footer.cvbLogoAlt}
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </a>

              <nav aria-label="Hauptnavigation" className="hidden md:flex items-center gap-8">
                {navigation.links.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="text-[13px] font-spartan font-bold uppercase tracking-[0.08em] text-[#384808] hover:text-[#889028] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <a
                  {...composeProps}
                  className="tech-cta-primary !h-10 !pl-4 !pr-1.5 !text-xs sm:!text-[13px]"
                >
                  <span className="hidden sm:inline">{navigation.ctaLabel}</span>
                  <span className="sm:hidden">E-Mail</span>
                  {composeExternal ? <span className="sr-only"> (öffnet in neuem Tab)</span> : null}
                <span className="tech-ci !w-7 !h-7 shadow-sm">
                    <ArrowUpRight size={14} />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="md:hidden p-2 rounded-xl border border-[#A09048]/40 text-[#384808] cursor-pointer"
                  aria-label="Menü öffnen"
                  aria-expanded={mobileMenuOpen}
                >
                  <Menu size={19} />
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* HERO SECTION — Framed Rounded Container with Integrated Curved Corner Notches */}
      <section
        id="top"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="bg-[#FFFFFF] px-2 py-2 sm:px-4 w-full max-w-full overflow-hidden"
      >
        <div className="relative w-full max-w-full h-[75dvh] min-h-[520px] sm:h-[88dvh] sm:min-h-[600px] rounded-tl-none rounded-tr-[24px] sm:rounded-tr-[34px] rounded-b-[28px] sm:rounded-b-[34px] overflow-hidden bg-[#F4F2E6] border-b border-[#A09048]/25 shadow-[0_20px_28px_-20px_rgba(56,72,8,0.22)] flex flex-col justify-between">
          {/* Full-Bleed Background Motorhome Photo */}
          <motion.div
            style={{ x: imgX, y: imgY, scale: 1.04 }}
            className="absolute inset-0 w-full h-full pointer-events-none will-change-transform z-0"
          >
            <img
              src={hero.image}
              alt={hero.imageAlt}
              loading="eager"
              className="w-full h-full object-cover object-[72%_center] sm:object-[78%_center]"
            />
            {/* Soft Warm Cream Left-to-Right Fade so Dark Olive Headlines are Ultra-Crisp */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#F4F2E6]/92 via-[#F4F2E6]/78 to-[#F4F2E6]/25 md:bg-gradient-to-r md:from-[#F4F2E6]/96 md:via-[#F4F2E6]/82 md:via-45% md:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/40 via-transparent to-transparent h-28 pointer-events-none" />
          </motion.div>

          {/* TOP BAR WITH CURVED WHITE CORNER NOTCHES */}
          <header className="relative z-20 flex items-start justify-between w-full">
            {/* Top-Left White Notch: Brand Wordmark */}
            <div className="relative bg-[#FFFFFF] rounded-br-[24px] sm:rounded-br-[30px] pl-4 pr-6 sm:pl-7 sm:pr-8 py-3 sm:py-4 flex items-center gap-2.5 shrink-0">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('top');
                }}
                className="flex items-center group"
                aria-label={`${company.name} — Zur Startseite`}
              >
                <img
                  src={siteContent.footer.cvbLogo}
                  alt={siteContent.footer.cvbLogoAlt}
                  className="h-8 sm:h-10 w-auto object-contain group-hover:scale-[1.02] transition-transform"
                />
              </a>

              {/* Concave Fillet Right */}
              <svg
                aria-hidden="true"
                className="block absolute top-0 -right-[26px] w-[26px] h-[26px] pointer-events-none"
                viewBox="0 0 26 26"
              >
                <path d="M0 0 H26 A26 26 0 0 0 0 26 Z" fill="#FFFFFF" />
              </svg>
              {/* Concave Fillet Bottom */}
              <svg
                aria-hidden="true"
                className="block absolute -bottom-[26px] left-0 w-[26px] h-[26px] pointer-events-none"
                viewBox="0 0 26 26"
              >
                <path d="M0 0 H26 A26 26 0 0 0 0 26 Z" fill="#FFFFFF" />
              </svg>
            </div>

            {/* Center Navigation Links (Sitting cleanly over the top hero sky) */}
            <nav
              aria-label="Hauptnavigation"
              className="hidden md:flex items-center gap-7 lg:gap-10 pt-5 px-4"
            >
              {navigation.links.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="text-[13px] font-spartan font-bold uppercase tracking-[0.09em] text-[#172002] hover:text-[#384808] relative group py-1 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#A09048] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Top-Right Floating Actions: Email CTA + Mobile Menu (No White Notch) */}
            <div className="pr-4 sm:pr-7 pt-3 sm:pt-4 flex items-center gap-2 shrink-0">
              <a
                {...composeProps}
                className="tech-cta-primary !h-10 sm:!h-11 !pl-4 sm:!pl-5 !pr-1.5 !text-xs sm:!text-[13.5px]"
              >
                <span className="hidden sm:inline">{navigation.ctaLabel}</span>
                <span className="sm:hidden">E-Mail</span>
                {composeExternal ? <span className="sr-only"> (öffnet in neuem Tab)</span> : null}
                <span className="tech-ci !w-7 !h-7 sm:!w-8 sm:!h-8 shadow-sm">
                  <ArrowUpRight size={15} />
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2 rounded-xl border border-[#A09048]/40 bg-white/90 backdrop-blur-sm text-[#384808] hover:bg-[#F4F2E6] cursor-pointer shadow-sm"
                aria-label="Menü öffnen"
                aria-expanded={mobileMenuOpen}
              >
                <Menu size={19} />
              </button>
            </div>
          </header>

          {/* HERO EDITORIAL CONTENT (Left-aligned inside the rounded frame) */}
          <div className="relative z-10 w-full px-5 xs:px-6 sm:px-10 lg:px-14 py-6 xs:py-8 sm:py-16 lg:py-20 my-auto">
            <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6">
              {/* Eyebrow with Thin Horizontal Rule */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3.5"
              >
                <span className="font-spartan font-extrabold text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#384808]">
                  {hero.badge}
                </span>
                <span className="h-[1.5px] w-14 sm:w-20 bg-[#A09048]" />
              </motion.div>

              {/* CVB-Style High-Impact League Spartan Headline with Gold Accent & Swoosh (Single H1) */}
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-spartan font-black uppercase text-[36px] xs:text-[44px] sm:text-6xl lg:text-7xl xl:text-[80px] leading-[0.92] sm:leading-[0.92] tracking-tight text-[#384808] break-words"
              >
                <span className="block text-[#384808]">{hero.headlineMain}</span>
                <span className="block text-[30px] xs:text-[38px] sm:text-5xl lg:text-[54px] xl:text-6xl font-black tracking-tight mt-1.5 sm:mt-2 leading-[1.02]">
                  <span className="relative inline-block text-[#A09048]">
                    {hero.headlineAccent}
                    <svg
                      className="absolute left-0 -bottom-2 sm:-bottom-3 w-full h-2.5 sm:h-3.5 overflow-visible pointer-events-none"
                      viewBox="0 0 400 24"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 17C90 5 250 3 394 12"
                        fill="none"
                        stroke="#384808"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="text-[#889028]">.</span>
                  </span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18 }}
                className="font-spartan font-bold text-base sm:text-2xl text-[#384808] leading-snug"
              >
                {hero.subline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25 }}
                className="text-xs sm:text-base text-[#585828] leading-relaxed max-w-lg hidden xs:block"
              >
                {hero.description}
              </motion.p>

              {/* Primary & Secondary CTAs: 2 in a Row for Mobile */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32 }}
                className="flex flex-row items-center gap-2 xs:gap-3 sm:gap-4 pt-1 sm:pt-2 w-full max-w-md"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('projekte')}
                  className="tech-cta-primary flex-1 sm:flex-initial !h-11 sm:!h-12 !px-3 sm:!pl-6 sm:!pr-2 !text-xs xs:!text-sm justify-between shadow-md"
                >
                  <span className="truncate">{hero.primaryCta}</span>
                  <span className="tech-ci !w-7 !h-7 sm:!w-8 sm:!h-8 shrink-0 shadow-sm ml-1">
                    <ArrowUpRight size={15} />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('kontakt')}
                  className="tech-cta-ghost flex-1 sm:flex-initial !h-11 sm:!h-12 !px-3 sm:!px-5 !text-xs xs:!text-sm justify-center gap-1.5 shrink-0 shadow-xs"
                >
                  <Mail size={15} className="text-[#889028] shrink-0" />
                  <span className="truncate">{hero.secondaryCta}</span>
                </button>
              </motion.div>
            </div>
          </div>

          <div className="h-4 sm:h-6" />
        </div>
      </section>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs cursor-pointer"
            />
            <motion.aside
              ref={containerRef}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-[#172002] border-l border-[#A09048]/35 shadow-2xl flex flex-col justify-between p-6 text-white z-10"
              role="dialog"
              aria-modal="true"
              aria-label="Mobiles Menü"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#A09048]/25">
                  <span className="font-spartan font-black text-lg text-white">
                    {company.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-xl border border-[#A09048]/35 text-[#F4F2E6] hover:bg-white/10 cursor-pointer"
                    aria-label="Menü schließen"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav className="flex flex-col gap-2">
                  {navigation.links.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 font-spartan font-bold uppercase tracking-wider text-sm text-[#F4F2E6]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={16} className="text-[#A09048]" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#A09048]/25 space-y-4">
                <a
                  {...composeProps}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2.5 h-12 px-5 rounded-full bg-[#A09048] hover:bg-[#889028] text-[#172002] hover:text-white font-spartan font-black text-sm uppercase tracking-wider transition-colors"
                >
                  <Mail size={16} />
                  <span>{navigation.ctaLabel}</span>
                  {composeExternal ? <span className="sr-only"> (öffnet in neuem Tab)</span> : null}
                </a>
                <p className="text-xs text-[#F4F2E6]/70 text-center">
                  {company.street} · {company.postalCity}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
