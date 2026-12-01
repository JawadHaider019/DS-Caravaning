import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteContent } from '@/data/content';

export const metadata = {
  title: 'Seite nicht gefunden | DS-Caravaning GmbH',
  description: 'Die aufgerufene Seite existiert nicht. Hier geht es zurück zur Startseite der DS-Caravaning GmbH.',
  // Next.js setzt für not-found automatisch `noindex` — kein eigener robots-Eintrag nötig.
};

export default function NotFound() {
  const { notFound } = siteContent;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main id="hauptinhalt" className="flex-1 py-16 sm:py-20 lg:py-28 bg-gradient-to-b from-[#F4F2E6]/60 to-[#FFFFFF]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="tech-card-white p-7 sm:p-10 lg:p-14 space-y-7 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A09048]/15 border border-[#A09048]/40 font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#384808]">
              <Compass size={13} className="text-[#889028]" />
              Fehler {notFound.code}
            </span>

            <p
              aria-hidden="true"
              className="font-spartan font-black leading-none text-[88px] xs:text-[110px] sm:text-[150px] text-[#A09048]/25 select-none"
            >
              {notFound.code}
            </p>

            <h1 className="font-spartan font-black uppercase text-3xl sm:text-4xl lg:text-[46px] text-[#384808] leading-[1.05] tracking-tight">
              {notFound.heading}
              <span className="text-[#A09048]">.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#585828] leading-relaxed max-w-md mx-auto">
              {notFound.text}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-[#384808] hover:bg-[#2D3A06] text-white font-spartan font-bold text-sm uppercase tracking-wider transition-colors shadow-sm"
              >
                <ArrowLeft size={16} />
                <span>{notFound.buttonLabel}</span>
              </Link>

              <Link
                href="/#projekte"
                className="inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-white hover:bg-[#F4F2E6] border border-[#A09048]/40 hover:border-[#384808] text-[#384808] font-spartan font-bold text-sm uppercase tracking-wider transition-colors shadow-xs"
              >
                <span>Projekte ansehen</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
