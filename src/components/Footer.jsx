'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowUp, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { siteContent } from '@/data/content';
import { getEmailAddress, getMailtoHref } from '@/lib/email';
import { ScrollReveal } from './ScrollReveal';
import { scrollToTop } from '@/lib/scrollTo';

export const Footer = () => {
  const { company, footer, navigation } = siteContent;
  const emailAddress = getEmailAddress();
  const mailtoHref = getMailtoHref(emailAddress);
  const currentYear = new Date().getFullYear();


  return (
    <footer className="relative bg-gradient-to-b from-[#243004] via-[#172002] to-[#080B01] text-white border-t border-[#A09048]/35 w-full max-w-full overflow-hidden">
      {/* Ambient Glow Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[250px] bg-[#A09048]/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-[#889028]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-14 sm:pt-16 pb-8">
        <ScrollReveal direction="up" distance={24} duration={0.65}>
          {/* Main Footer Grid: 3 Balanced Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/10 items-start">
          {/* Column 1 (lg:col-span-5): Brand Logo, Description & Direct Email */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex items-center group cursor-pointer"
              aria-label={`${company.name} — Zur Startseite`}
            >
              <div className="bg-white rounded-2xl px-4 py-2.5 shadow-sm inline-flex items-center transition-transform group-hover:scale-[1.02]">
                <img
                  src={footer.cvbLogo}
                  alt={footer.cvbLogoAlt}
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-sm text-[#F4F2E6]/80 leading-relaxed max-w-sm">
              {footer.description}
            </p>

            {/* Direct Email Contact Link */}
            <div className="pt-1">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-[#A09048]/35 text-[#F4F2E6] hover:text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer group"
                aria-label="E-Mail an DS-Caravaning GmbH senden"
              >
                <Mail size={14} className="text-[#A09048] group-hover:scale-110 transition-transform" />
                <span>{emailAddress}</span>
              </a>
            </div>
          </div>

          {/* Column 2 (lg:col-span-3): Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-spartan font-black text-xs uppercase tracking-[0.18em] text-[#A09048]">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-[#F4F2E6]/85">
              {navigation.links.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1.5 transition-all"
                  >
                    <span className="text-[#889028] text-xs">›</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 (lg:col-span-4): Unternehmenssitz & Registerdaten */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-spartan font-black text-xs uppercase tracking-[0.18em] text-[#A09048]">
              Unternehmenssitz
            </h3>
            <div className="space-y-2 text-sm text-[#F4F2E6]/85 leading-relaxed">
              <p className="font-bold text-white text-base">{company.name}</p>
              <p className="text-xs text-[#F4F2E6]/75">
                Geschäftsführer: <span className="text-white font-medium">{company.managingDirector}</span>
              </p>
              <div className="pt-1 flex items-start gap-2 text-xs sm:text-sm text-[#F4F2E6]/85">
                <MapPin size={15} className="text-[#A09048] shrink-0 mt-0.5" />
                <span>
                  {company.street}
                  <br />
                  {company.postalCity}
                </span>
              </div>
              <p className="text-[11px] text-[#F4F2E6]/60 pt-1">
                {company.hrb} · {company.country}
              </p>

              {/* CVB-Partnerschaft */}
              <a
                href={footer.cvbPartnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#889028]/20 hover:bg-[#889028]/30 border border-[#889028]/40 hover:border-[#A09048] text-[#F4F2E6] hover:text-white text-xs font-spartan font-bold uppercase tracking-wider transition-colors group/partner"
              >
                <ShieldCheck size={14} className="text-[#A09048] shrink-0" />
                <span>CVB-Partner</span>
                <span className="sr-only"> (öffnet in neuem Tab)</span>
                <ArrowUpRight
                  size={13}
                  className="text-[#A09048] shrink-0 transition-transform group-hover/partner:translate-x-0.5 group-hover/partner:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal Links & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F4F2E6]/75">
          {/*
            Prerendered with the build year, re-rendered with the visitor's
            actual year on hydration — hence suppressHydrationWarning.
          */}
          <p suppressHydrationWarning>
            © {currentYear} {company.name} · Alle Rechte vorbehalten.
          </p>

          <div className="flex items-center gap-6">
            {footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white hover:underline transition-colors text-xs"
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#A09048] text-[#F4F2E6] hover:text-[#172002] font-spartan font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer shrink-0 ml-2"
              aria-label="Nach oben scrollen"
            >
              <span>Nach oben</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </footer>
  );
};
