import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EmailLink } from '@/components/EmailLink';
import { siteContent } from '@/data/content';

export const metadata = {
  title: 'Datenschutzerklärung | DS-Caravaning GmbH',
  description: 'Informationen zum Datenschutz auf der Website der DS-Caravaning GmbH.',
};

const Section = ({ number, heading, children }) => (
  <section className="space-y-2">
    <h2 className="font-spartan font-black text-lg text-[#384808]">
      {number}. {heading}
    </h2>
    <div className="space-y-3">{children}</div>
  </section>
);

const ExternalLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-[#384808] font-semibold underline hover:text-[#889028] break-words"
  >
    {children}
    <span className="sr-only"> (öffnet in neuem Tab)</span>
  </a>
);

export default function DatenschutzPage() {
  const { company, legal } = siteContent;
  const { hosting, supervisoryAuthority } = legal;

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
              <span className="tech-tag">Datenschutz</span>
              <h1 className="font-spartan font-black uppercase text-3xl sm:text-4xl text-[#384808]">
                Datenschutzerklärung
              </h1>
            </div>

            <div className="space-y-7 text-sm sm:text-base text-[#585828] leading-relaxed">
              <p>
                Wir freuen uns über Dein Interesse an unserer Website. Der Schutz
                Deiner personenbezogenen Daten ist uns wichtig. Nachfolgend
                informieren wir Dich gemäß Art. 13 und 14 der
                Datenschutz-Grundverordnung (DSGVO) darüber, welche Daten beim
                Besuch dieser Website verarbeitet werden, zu welchem Zweck und auf
                welcher Rechtsgrundlage das geschieht und welche Rechte Dir zustehen.
              </p>

              <Section number="1" heading="Verantwortlicher">
                <p>
                  Verantwortlich für die Datenverarbeitung auf dieser Website im
                  Sinne des Art. 4 Nr. 7 DSGVO ist:
                </p>
                <p>
                  {company.name}
                  <br />
                  Geschäftsführer: {company.managingDirector}
                  <br />
                  {company.street}
                  <br />
                  {company.postalCity}
                  <br />
                  {company.country}
                </p>
                <p>
                  E-Mail: <EmailLink />
                  {legal.phone ? (
                    <>
                      <br />
                      Telefon: {legal.phone}
                    </>
                  ) : null}
                </p>
                <p>
                  Einen Datenschutzbeauftragten haben wir nicht bestellt, da die
                  gesetzlichen Voraussetzungen hierfür nicht vorliegen. Für alle
                  Fragen zum Datenschutz erreichst Du uns unter den oben genannten
                  Kontaktdaten.
                </p>
              </Section>

              <Section number="2" heading="Hosting und Server-Logfiles">
                <p>
                  Diese Website wird bei einem externen Dienstleister gehostet:
                </p>
                <p>
                  {hosting.provider}
                  <br />
                  {hosting.address}
                </p>
                <p>
                  Der Anbieter verarbeitet die Daten, die beim Aufruf dieser
                  Website anfallen, ausschließlich in unserem Auftrag und nach
                  unseren Weisungen. Mit dem Anbieter haben wir hierzu einen
                  Vertrag über die Auftragsverarbeitung gemäß Art. 28 DSGVO
                  geschlossen. Die Server befinden sich in{' '}
                  {hosting.serverLocation}. Nähere Informationen findest Du in der
                  Datenschutzerklärung des Anbieters:{' '}
                  <ExternalLink href={hosting.privacyUrl}>
                    {hosting.privacyUrl}
                  </ExternalLink>
                  .
                </p>
                <p>
                  Bei jedem Aufruf dieser Website erhebt der Hosting-Anbieter
                  automatisch Informationen, die Dein Browser übermittelt, und
                  speichert sie in sogenannten Server-Logfiles. Dies sind:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>die anonymisierte bzw. gekürzte IP-Adresse des aufrufenden Geräts</li>
                  <li>Datum und Uhrzeit des Zugriffs</li>
                  <li>Name und URL der abgerufenen Datei</li>
                  <li>übertragene Datenmenge und Meldung über den Erfolg des Abrufs</li>
                  <li>Browsertyp und Browserversion sowie verwendetes Betriebssystem</li>
                  <li>die zuvor besuchte Seite (Referrer-URL)</li>
                </ul>
                <p>
                  Die Verarbeitung dieser Daten ist technisch erforderlich, um die
                  Website auszuliefern, ihre Stabilität und Sicherheit zu
                  gewährleisten und Angriffe abzuwehren. Rechtsgrundlage ist
                  Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt
                  in dem sicheren und störungsfreien Betrieb dieser Website. Eine
                  Zusammenführung dieser Daten mit anderen Datenquellen oder eine
                  Auswertung zu Werbezwecken findet nicht statt.
                </p>
                <p>
                  Die Server-Logfiles werden nach {hosting.logRetention}{' '}
                  automatisch gelöscht. Eine längere Speicherung erfolgt nur, wenn
                  dies zur Aufklärung eines konkreten Sicherheitsvorfalls
                  erforderlich ist; in diesem Fall werden die betroffenen Logfiles
                  bis zum Abschluss der Aufklärung aufbewahrt.
                </p>
              </Section>

              <Section number="3" heading="Keine Cookies, kein Tracking, keine externen Dienste">
                <p>
                  Diese Website ist eine statische Website. Sie setzt keine
                  Cookies, verwendet keine Analyse-, Tracking- oder
                  Reichweitenmesswerkzeuge und erstellt keine Nutzungsprofile. Ein
                  Cookie-Banner ist daher nicht erforderlich.
                </p>
                <p>
                  Es werden außerdem keine Inhalte von Servern Dritter nachgeladen:
                  Schriftarten werden von unserem eigenen Server ausgeliefert, und
                  es sind keine externen Karten, Videos, Schaltflächen oder
                  Social-Media-Plugins eingebunden. Beim Aufruf dieser Website wird
                  Deine IP-Adresse somit an keinen Dritten außer den oben genannten
                  Hosting-Anbieter übermittelt.
                </p>
              </Section>

              <Section number="4" heading="Kontaktaufnahme per E-Mail">
                <p>
                  Auf dieser Website gibt es kein Kontaktformular. Wenn Du uns per
                  E-Mail kontaktierst, verarbeiten wir die von Dir übermittelten
                  Daten — in der Regel Deine E-Mail-Adresse, Deinen Namen und den
                  Inhalt Deiner Nachricht — ausschließlich zur Bearbeitung Deines
                  Anliegens und für den Fall von Anschlussfragen.
                </p>
                <p>
                  Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Deine
                  Anfrage auf den Abschluss oder die Durchführung eines Vertrages
                  gerichtet ist. In allen übrigen Fällen ist Rechtsgrundlage
                  Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt
                  in der Beantwortung von Anfragen, die an uns gerichtet werden.
                </p>
                <p>
                  Wir löschen Deine Anfrage, sobald sie abschließend bearbeitet ist
                  und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
                  Unterliegt die Korrespondenz handels- oder steuerrechtlichen
                  Aufbewahrungsfristen, bewahren wir sie für die gesetzlich
                  vorgeschriebene Dauer von sechs bzw. zehn Jahren auf (§ 257 HGB,
                  § 147 AO) und verarbeiten sie bis zum Ablauf dieser Fristen
                  ausschließlich zur Erfüllung dieser Pflichten.
                </p>
                <p>
                  Die Übermittlung Deiner Daten ist für die Kontaktaufnahme
                  erforderlich. Ohne diese Angaben können wir Dein Anliegen nicht
                  bearbeiten. Eine Weitergabe an Dritte findet nicht statt.
                </p>
              </Section>

              <Section number="5" heading="Verschlüsselte Übertragung">
                <p>
                  Diese Website wird ausschließlich über eine verschlüsselte
                  Verbindung (SSL/TLS) ausgeliefert. Du erkennst eine
                  verschlüsselte Verbindung daran, dass die Adresszeile Deines
                  Browsers mit „https://“ beginnt. Dadurch können die Daten, die
                  Du an uns übermittelst, nicht von Dritten mitgelesen werden.
                </p>
              </Section>

              <Section number="6" heading="Links zu externen Websites">
                <p>
                  Die auf dieser Website verlinkten Projektseiten sind externe
                  Websites Dritter bzw. eigenständige Angebote. Beim Klick auf
                  einen solchen Link verlässt Du diese Website. Für die Inhalte und
                  den Datenschutz der verlinkten Seiten sind ausschließlich deren
                  jeweilige Betreiber verantwortlich; auf die dortige
                  Datenverarbeitung haben wir keinen Einfluss. Bitte informiere
                  Dich auf den verlinkten Seiten über die jeweilige
                  Datenverarbeitung.
                </p>
              </Section>

              <Section number="7" heading="Keine Datenübermittlung in Drittländer">
                <p>
                  Eine Übermittlung Deiner personenbezogenen Daten in Länder
                  außerhalb der Europäischen Union oder des Europäischen
                  Wirtschaftsraums findet nicht statt.
                </p>
              </Section>

              <Section number="8" heading="Keine automatisierte Entscheidungsfindung">
                <p>
                  Eine automatisierte Entscheidungsfindung einschließlich Profiling
                  im Sinne des Art. 22 DSGVO findet nicht statt.
                </p>
              </Section>

              <Section number="9" heading="Deine Rechte als betroffene Person">
                <p>
                  Hinsichtlich der von uns verarbeiteten personenbezogenen Daten
                  stehen Dir die folgenden Rechte zu:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong className="font-semibold text-[#384808]">
                      Recht auf Auskunft (Art. 15 DSGVO):
                    </strong>{' '}
                    Du kannst Auskunft darüber verlangen, ob und welche Daten wir
                    über Dich verarbeiten, sowie über die weiteren in Art. 15 DSGVO
                    genannten Informationen.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#384808]">
                      Recht auf Berichtigung (Art. 16 DSGVO):
                    </strong>{' '}
                    Du kannst die Berichtigung unrichtiger und die
                    Vervollständigung unvollständiger Daten verlangen.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#384808]">
                      Recht auf Löschung (Art. 17 DSGVO):
                    </strong>{' '}
                    Du kannst die Löschung Deiner Daten verlangen, sofern keine
                    gesetzlichen Aufbewahrungspflichten entgegenstehen.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#384808]">
                      Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO):
                    </strong>{' '}
                    Du kannst verlangen, dass die Verarbeitung Deiner Daten
                    eingeschränkt wird.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#384808]">
                      Recht auf Datenübertragbarkeit (Art. 20 DSGVO):
                    </strong>{' '}
                    Du kannst verlangen, die Daten, die Du uns bereitgestellt hast,
                    in einem strukturierten, gängigen und maschinenlesbaren Format
                    zu erhalten.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#384808]">
                      Recht auf Widerruf einer Einwilligung (Art. 7 Abs. 3 DSGVO):
                    </strong>{' '}
                    Eine erteilte Einwilligung kannst Du jederzeit mit Wirkung für
                    die Zukunft widerrufen.
                  </li>
                </ul>
                <p>
                  Zur Ausübung Deiner Rechte genügt eine Nachricht an{' '}
                  <EmailLink />.
                </p>
              </Section>

              <Section number="10" heading="Widerspruchsrecht">
                <p>
                  Soweit wir Deine personenbezogenen Daten auf Grundlage
                  berechtigter Interessen gemäß Art. 6 Abs. 1 lit. f DSGVO
                  verarbeiten, hast Du das Recht, aus Gründen, die sich aus Deiner
                  besonderen Situation ergeben, jederzeit Widerspruch gegen diese
                  Verarbeitung einzulegen (Art. 21 DSGVO). Wir verarbeiten die
                  betreffenden Daten dann nicht mehr, es sei denn, wir können
                  zwingende schutzwürdige Gründe für die Verarbeitung nachweisen,
                  die Deine Interessen, Rechte und Freiheiten überwiegen, oder die
                  Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung
                  von Rechtsansprüchen.
                </p>
              </Section>

              <Section number="11" heading="Beschwerderecht bei der Aufsichtsbehörde">
                <p>
                  Unbeschadet anderer Rechtsbehelfe hast Du gemäß Art. 77 DSGVO das
                  Recht, Beschwerde bei einer Datenschutz-Aufsichtsbehörde
                  einzulegen, wenn Du der Ansicht bist, dass die Verarbeitung
                  Deiner personenbezogenen Daten gegen die DSGVO verstößt. Du
                  kannst Dich dabei an die Aufsichtsbehörde Deines
                  Aufenthaltsorts, Deines Arbeitsplatzes oder des Ortes des
                  mutmaßlichen Verstoßes wenden.
                </p>
                <p>
                  Die für uns zuständige Aufsichtsbehörde ist:
                </p>
                <p>
                  {supervisoryAuthority.name}
                  <br />
                  {supervisoryAuthority.address}
                  <br />
                  <ExternalLink href={supervisoryAuthority.url}>
                    {supervisoryAuthority.url}
                  </ExternalLink>
                </p>
              </Section>

              <Section number="12" heading="Änderungen dieser Datenschutzerklärung">
                <p>
                  Wir passen diese Datenschutzerklärung an, wenn sich die
                  Datenverarbeitung auf dieser Website oder die rechtlichen
                  Vorgaben ändern. Es gilt jeweils die hier abrufbare Fassung.
                </p>
                <p className="text-xs text-[#585828]/80 pt-2">
                  Stand: {legal.privacyPolicyDate}
                </p>
              </Section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
