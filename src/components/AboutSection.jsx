'use client';

import React from 'react';
import { Calendar, UserCheck, Globe, Compass, ArrowUpRight, Check } from 'lucide-react';
import { siteContent } from '@/data/content';
import { ScrollReveal } from './ScrollReveal';

const bentoCards = [
  {
    icon: Calendar,
    title: 'Seit 2015',
    description:
      'Eigene Praxis in der Wohnmobil- und Caravan-Vermietung am Niederrhein.',
  },
  {
    icon: UserCheck,
    title: 'Detlef Scheer',
    description:
      'Geschäftsführer der DS-Caravaning GmbH und Gründer des CVB.',
  },
  {
    icon: Globe,
    title: 'Deutschlandweit',
    description:
      'Unterstützung, Wissen und starke Partner für Vermieter.',
  },
  {
    icon: Compass,
    title: 'Essen 2027',
    description:
      'Vermieterwelt als Sonderfläche auf der Reise + Camping, Halle 2.',
  },
];

const focusAreas = [
  'Eigene Wohnmobil-Vermietung',
  'Bundesweites Vermieter-Netzwerk',
  'Messe & Vermieterportal',
];

export const AboutSection = () => {
  const { about, company } = siteContent;

  const scrollToProjects = () => {
    const el = document.getElementById('projekte');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="ueber-uns" className="py-12 sm:py-16 lg:py-20 bg-[#FFFFFF] w-full max-w-full overflow-hidden">
      <div className="w-full max-w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* TOP SECTION HEADER: Left Heading, Right Text (CVB-Office / CVB-Tool Style) */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12 pb-6 sm:pb-8 border-b border-[#A09048]/20">
            <div className="lg:col-span-7 space-y-4">
              <span className="tech-tag">{about.tag}</span>
              <h2 className="font-spartan text-[26px] sm:text-5xl lg:text-[54px] font-black uppercase text-[#384808] leading-[1.08] sm:leading-[1.02] tracking-tight break-words">
                {about.heading} —{' '}
                <span className="text-[#889028]">
                  Kompetenz<span className="text-[#A09048]">.</span>
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#585828] leading-relaxed">
                {about.text}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* BENTO GRID WITH STAGGERED SCROLL REVEALS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* LEFT COLUMN: 16:9 on Mobile/Tablet, Tall Portrait on Desktop */}
          <ScrollReveal direction="up" delay={0.08} distance={28} className="lg:col-span-4 h-full">
            <div className="group relative rounded-[28px] overflow-hidden border border-[#A09048]/25 bg-[#172002] aspect-video lg:aspect-auto lg:min-h-[680px] xl:min-h-[720px] shadow-[0_18px_45px_-20px_rgba(56,72,8,0.18)] h-full">
              <img
                src="/images/ds_caravaning_about.jpg"
                alt="Modernes Wohnmobil der DS-Caravaning GmbH im Morgenlicht"
                loading="lazy"
                className="w-full h-full object-cover object-[center_72%] lg:object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {/* Subtle Black Bottom Gradient Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

              {/* Clean Text Directly at Bottom-Left */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="font-spartan font-black text-sm sm:text-base uppercase tracking-wider leading-tight">
                  {company.name}
                </p>
                <p className="text-xs sm:text-sm text-white/85 leading-snug mt-0.5">
                  {company.postalCity} · {company.managingDirector}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT COLUMN: Unified Profile Card (Top) + 2x2 Cards (Bottom) */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-5">
            {/* TOP DIV: Olive-to-Black Gradient Unternehmensprofil Card */}
            <ScrollReveal direction="up" delay={0.14} distance={28}>
              <div className="relative rounded-[28px] bg-gradient-to-br from-[#384808] via-[#172002] to-[#080B01] border border-[#A09048]/45 text-white p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(23,32,2,0.55)] overflow-hidden">
                <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#A09048]/12 blur-[80px] pointer-events-none" />

                <div className="relative z-10 flex flex-col gap-5">
                  <div className="space-y-3">
                    <h3 className="font-spartan font-black uppercase text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                      {company.name}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#F4F2E6]/85 leading-relaxed max-w-2xl">
                      Geführt von {company.managingDirector} mit Sitz in{' '}
                      {company.postalCity}. Alle Projekte bündeln Praxis,
                      Netzwerk und digitale Services rund um das Reisemobil.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/15 space-y-3">
                    <p className="font-spartan font-bold text-[11px] uppercase tracking-[0.14em] text-[#A09048]">
                      Schwerpunkte
                    </p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
                      {focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#F4F2E6]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#A09048] text-[#172002] flex items-center justify-center shrink-0">
                            <Check size={11} strokeWidth={3} />
                          </span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={scrollToProjects}
                      className="inline-flex items-center gap-3 h-11 pl-5 pr-1.5 rounded-full bg-[#A09048] hover:bg-[#889028] text-[#172002] hover:text-white font-spartan font-extrabold text-sm tracking-tight transition-all cursor-pointer shadow-md group"
                    >
                      <span>Projekte ansehen</span>
                      <span className="w-8 h-8 rounded-full bg-[#172002] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight size={15} />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* BOTTOM DIV: 2x2 Cards Grid with Staggered Scroll Reveals */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {bentoCards.map((card, idx) => {
                const Icon = card.icon;
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <ScrollReveal
                    key={card.title}
                    direction="up"
                    delay={0.18 + idx * 0.08}
                    distance={24}
                    className="h-full"
                  >
                    <div className="relative overflow-hidden rounded-[28px] bg-white border border-[#E7E4D6] hover:border-[#6D7D22] shadow-[0_10px_28px_-16px_rgba(56,72,8,0.08)] hover:shadow-[0_20px_45px_-18px_rgba(56,72,8,0.22)] p-6 sm:p-7 flex flex-col justify-between min-h-[190px] h-full transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                      {/* Top Dark Olive Edge Line Accent on Hover */}
                      <div
                        aria-hidden="true"
                        className="absolute top-0 inset-x-0 h-[4px] bg-[#384808] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      {/* Top Row: Icon Container (Left) + Big Number (Right) */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-[52px] h-[52px] rounded-2xl bg-[#F2EFE6] border border-[#DDD8C2] text-[#384808] flex items-center justify-center shrink-0 group-hover:bg-[#384808] group-hover:text-white group-hover:border-[#384808] group-hover:shadow-md transition-all duration-300">
                          <Icon size={22} strokeWidth={2} />
                        </div>

                        <span className="font-spartan font-black text-3xl sm:text-4xl leading-none text-[#E2DFD2] group-hover:text-[#C4BE92] transition-colors duration-300 select-none">
                          {num}
                        </span>
                      </div>

                      {/* Middle: Title & Description */}
                      <div className="space-y-2 pt-5 pr-8 sm:pr-10">
                        <h3 className="font-spartan font-black uppercase text-base sm:text-lg tracking-tight text-[#172002] leading-snug">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4A4E24] leading-relaxed">
                          {card.description}
                        </p>
                      </div>

                      {/* Bottom-Right: Circular Radio Indicator on Hover */}
                      <div
                        aria-hidden="true"
                        className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 pointer-events-none"
                      >
                        <div className="w-8 h-8 rounded-full border border-[#889028]/45 bg-white flex items-center justify-center shadow-xs opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#6D7D22]" />
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
