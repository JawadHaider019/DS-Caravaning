'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Mail, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { siteContent } from '@/data/content';
import { composeLinkProps, isComposeExternal } from '@/lib/email';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { scrollToElement } from '@/lib/scrollTo';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const composeProps = composeLinkProps();
  const composeExternal = isComposeExternal();
  const { containerRef } = useFocusTrap(mobileMenuOpen);
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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

  const handleNavClick = (e, id) => {
    setMobileMenuOpen(false);
    if (!isHome) return; // Allow normal link navigation to /#id from legal pages
    e.preventDefault();
    scrollToElement(id, 84);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#A09048]/30 shadow-[0_6px_28px_-10px_rgba(56,72,8,0.14)] py-2.5 sm:py-3'
            : 'bg-[#F4F2E6]/90 backdrop-blur-md border-b border-[#A09048]/20 py-3 sm:py-3.5'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 flex items-center justify-between gap-3">
          {/* Brand Wordmark (links to top) */}
          <Link
            href={isHome ? '#top' : '/'}
            onClick={(e) => isHome && handleNavClick(e, 'top')}
            className="flex items-center group shrink-0"
            aria-label={`${siteContent.company.name} — Zur Startseite`}
          >
            <img
              src={siteContent.footer.cvbLogo}
              alt={siteContent.footer.cvbLogoAlt}
              className="h-8 sm:h-9 w-auto object-contain group-hover:scale-[1.02] transition-transform"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Hauptnavigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {siteContent.navigation.links.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="group relative py-1.5 text-[13px] font-spartan font-bold uppercase tracking-[0.08em] text-[#384808] hover:text-[#889028] transition-colors whitespace-nowrap"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#A09048] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Actions: Email Button (always visible) + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              {...composeProps}
              className="tech-cta-primary !h-10 !pl-4 !pr-1.5 !text-xs sm:!text-[13px]"
            >
              <span className="hidden sm:inline">{siteContent.navigation.ctaLabel}</span>
              <span className="sm:hidden">E-Mail</span>
              {composeExternal ? <span className="sr-only"> (öffnet in neuem Tab)</span> : null}
                <span className="tech-ci !w-7 !h-7 shadow-sm">
                <ArrowUpRight size={14} />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl border border-[#A09048]/40 bg-white text-[#384808] hover:bg-[#F4F2E6] transition-colors cursor-pointer"
              aria-label="Menü öffnen"
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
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
                    {siteContent.company.name}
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
                  {siteContent.navigation.links.map((item) => (
                    <Link
                      key={item.id}
                      href={`/#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 font-spartan font-bold uppercase tracking-wider text-sm text-[#F4F2E6] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={16} className="text-[#A09048]" />
                    </Link>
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
                  <span>{siteContent.navigation.ctaLabel}</span>
                  {composeExternal ? <span className="sr-only"> (öffnet in neuem Tab)</span> : null}
                </a>
                <p className="text-xs text-[#F4F2E6]/70 text-center">
                  {siteContent.company.street} · {siteContent.company.postalCity}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
