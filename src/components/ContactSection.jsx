'use client';

import React from 'react';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { siteContent } from '@/data/content';
import { getEmailAddress, getMailtoHref, composeLinkProps, isComposeExternal } from '@/lib/email';
import { ScrollReveal } from './ScrollReveal';

/**
 * Top padding is deliberately small: the pinned Projekte panel above ends with
 * the cards centred in the viewport, which already leaves clear space below
 * them. Bottom padding stays full, to separate the card from the footer.
 */
export const ContactSection = () => {
  const { contact, company } = siteContent;
  const emailAddress = getEmailAddress();
  const mailtoHref = getMailtoHref(emailAddress);
  const composeProps = composeLinkProps(emailAddress);
  const composeExternal = isComposeExternal();

  return (
    <section id="kontakt" className="pt-4 sm:pt-5 lg:pt-6 pb-14 sm:pb-20 lg:pb-24 bg-[#FFFFFF] w-full max-w-full overflow-hidden">
      <div className="w-full max-w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <ScrollReveal direction="up" distance={30} duration={0.7}>
          {/* Main Container with Full Olive & Black Gradient Background */}
          <div className="relative rounded-[32px] sm:rounded-[36px] bg-gradient-to-br from-[#384808] via-[#172002] to-[#080B01] border border-[#A09048]/35 shadow-[0_24px_65px_-20px_rgba(23,32,2,0.7)] p-6 sm:p-8 lg:p-12 overflow-hidden">
            {/* Ambient Background Glow Effects */}
            <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#A09048]/15 blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#889028]/15 blur-[100px] pointer-events-none" />

            {/* Symmetrical 2-Column Layout Separated by a Sleek Line */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 items-stretch">
              {/* LEFT SECTION: Contact & E-Mail CTA */}
              <div className="flex flex-col justify-between pb-8 lg:pb-0 lg:pr-10 xl:pr-14 border-b lg:border-b-0 lg:border-r border-[#A09048]/30">
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A09048]/20 border border-[#A09048]/40 font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#F4F2E6]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A09048] animate-pulse" />
                      {contact.tag}
                    </span>
                  </div>

                  <h2 className="font-spartan text-3xl sm:text-4xl lg:text-[46px] font-black uppercase text-white leading-[1.05] tracking-tight">
                    {contact.heading}
                    <span className="text-[#A09048]">.</span>
                  </h2>

                  <p className="text-sm sm:text-base lg:text-[17px] text-[#F4F2E6]/85 leading-relaxed max-w-lg">
                    {contact.text}
                  </p>
                </div>

                {/* Left Section Bottom Action Buttons */}
                <div className="pt-8 sm:pt-10 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 mt-auto">
                  {/* Action button → compose target (Gmail, if configured). */}
                  <a
                    {...composeProps}
                    className="inline-flex items-center justify-between gap-4 h-12 pl-6 pr-2 rounded-full bg-[#A09048] hover:bg-[#889028] text-[#172002] hover:text-white font-spartan font-extrabold text-sm sm:text-[15px] tracking-tight transition-all duration-300 shadow-md group cursor-pointer shrink-0"
                  >
                    <span>{contact.buttonLabel}</span>
                    {composeExternal ? (
                      <span className="sr-only"> (öffnet in neuem Tab)</span>
                    ) : null}
                    <span className="w-8 h-8 rounded-full bg-[#172002] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                  </a>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2.5 h-12 px-5 rounded-full bg-white hover:bg-[#F4F2E6] border border-[#A09048]/40 hover:border-[#384808] text-[#384808] hover:text-[#172002] text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer shrink-0"
                    aria-label="E-Mail-Adresse der DS-Caravaning GmbH"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#384808] text-white flex items-center justify-center shrink-0">
                      <Mail size={12} />
                    </span>
                    <span className="break-all">{emailAddress}</span>
                  </a>
                </div>
              </div>

              {/* RIGHT SECTION: Company Location & Details */}
              <div className="flex flex-col justify-between pt-8 lg:pt-0 lg:pl-10 xl:pl-14">
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A09048]/20 border border-[#A09048]/40 font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#F4F2E6]">
                      <MapPin size={12} className="text-[#A09048]" />
                      {contact.addressTitle}
                    </span>
                  </div>

                  <h3 className="font-spartan text-3xl sm:text-4xl lg:text-[46px] font-black uppercase text-white leading-[1.05] tracking-tight">
                    {company.name}
                  </h3>

                  <div className="space-y-2 pt-1 text-[#F4F2E6]/90">
                    <p className="text-sm sm:text-base font-semibold text-white">
                      Geschäftsführer:{' '}
                      <span className="text-[#A09048] font-bold">{company.managingDirector}</span>
                    </p>
                    <p className="text-sm sm:text-base text-[#F4F2E6]/85 leading-relaxed">
                      {company.street}
                      <br />
                      {company.postalCity}
                    </p>
                  </div>
                </div>

                {/* Right Bottom Meta Info (Matching Left Height) */}
                <div className="pt-8 sm:pt-10 border-t border-white/10 flex items-center justify-between gap-4 mt-auto">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#384808] border border-[#A09048]/40 flex items-center justify-center text-[#A09048] shrink-0">
                      <MapPin size={15} />
                    </span>
                    <span className="text-xs sm:text-sm text-[#F4F2E6]/80 font-medium">
                      41372 Niederkrüchten · Niederrhein
                    </span>
                  </div>

                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#889028]/25 border border-[#889028]/40 text-[#F4F2E6] font-spartan font-bold text-[11px] uppercase tracking-wider shrink-0">
                    CVB-Partner
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
