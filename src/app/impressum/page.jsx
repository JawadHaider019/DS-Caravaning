import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EmailLink } from '@/components/EmailLink';
import { siteContent } from '@/data/content';

export const metadata = {
  title: 'Impressum | DS-Caravaning GmbH',
  description: 'Impressum und gesetzliche Pflichtangaben der DS-Caravaning GmbH.',
};

export default function ImpressumPage() {
  const { company, legal } = siteContent;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main id="hauptinhalt" className="flex-1 py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F4F2E6]/60 to-[#FFFFFF]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-spartan font-bold uppercase tracking-wider text-[#384808] hover:text-[#889028] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Zurück zur Startseite</span>
          </Link>

          <div className="tech-card-white p-7 sm:p-10 space-y-6">
            <div className="space-y-2">
              <span className="tech-tag">Rechtliches</span>
              <h1 className="font-spartan font-black uppercase text-3xl sm:text-4xl text-[#384808]">
                Impressum
              </h1>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#585828] leading-relaxed">
              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  Angaben gemäß § 5 DDG / TMG
                </h2>
                <p>
                  {company.name}
                  <br />
                  {company.street}
                  <br />
                  {company.postalCity}
                  <br />
                  {company.country}
                </p>
              </div>

              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  Vertreten durch
                </h2>
                <p>Geschäftsführer: {company.managingDirector}</p>
              </div>

              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  Kontakt
                </h2>
                <p>
                  E-Mail: <EmailLink />
                  {legal.phone ? (
                    <>
                      <br />
                      Telefon: {legal.phone}
                    </>
                  ) : null}
                </p>
              </div>

              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  Registereintrag
                </h2>
                <p>
                  Handelsregister: {company.hrb}
                  <br />
                  Registergericht: {company.registerCourt}
                </p>
              </div>

              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  Umsatzsteuer-ID
                </h2>
                <p>
                  Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:{' '}
                  {company.vatId}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
