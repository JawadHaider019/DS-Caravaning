import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EmailText } from '@/components/EmailText';
import { siteContent } from '@/data/content';

export const metadata = {
  title: 'Datenschutzerklärung | DS-Caravaning GmbH',
  description: 'Informationen zum Datenschutz auf der Website der DS-Caravaning GmbH.',
};

export default function DatenschutzPage() {
  const { company } = siteContent;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1 py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F4F2E6]/60 to-[#FFFFFF]">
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
              <span className="tech-tag">Datenschutz</span>
              <h1 className="font-spartan font-black uppercase text-3xl sm:text-4xl text-[#384808]">
                Datenschutzerklärung
              </h1>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#585828] leading-relaxed">
              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  1. Verantwortlicher
                </h2>
                <p>
                  {company.name}, Geschäftsführer {company.managingDirector},{' '}
                  {company.street}, {company.postalCity}. E-Mail: <EmailText />
                </p>
              </div>

              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  2. Keine Cookies, kein Tracking, keine externen Dienste
                </h2>
                <p>
                  Diese statische Website setzt keine Cookies, verwendet keine
                  Analyse- oder Tracking-Tools und lädt keine externen
                  Schriftarten, Karten, Videos oder Social-Media-Plugins nach.
                </p>
              </div>

              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  3. Kontaktaufnahme per E-Mail
                </h2>
                <p>
                  Wenn Du uns per E-Mail kontaktierst, werden Deine Angaben aus
                  der E-Mail zur Bearbeitung der Anfrage gespeichert. Es gibt auf
                  dieser Website kein Kontaktformular.
                </p>
              </div>

              <div>
                <h2 className="font-spartan font-black text-lg text-[#384808] mb-1">
                  4. Externe Links
                </h2>
                <p>
                  Die auf dieser Website verlinkten Projektseiten sind externe
                  Websites Dritter bzw. eigenständige Angebote. Beim Klick auf
                  einen solchen Link verlässt Du diese Website; für die Inhalte
                  und den Datenschutz der verlinkten Seiten sind ausschließlich
                  deren jeweilige Betreiber verantwortlich.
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
