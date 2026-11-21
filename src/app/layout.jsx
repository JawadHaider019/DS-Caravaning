import { DM_Sans, League_Spartan } from 'next/font/google';
import { CustomCursor } from '@/components/CustomCursor';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  variable: '--font-league-spartan',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL('https://ds-caravaning.de'),
  title: 'DS-Caravaning GmbH | Projekte rund um Wohnmobil- und Caravan-Vermietung',
  description:
    'Die DS-Caravaning GmbH steht hinter Dog-Camper, dem Caravan-Vermieter-Bund, Mein Wohnmobil-Vermieter und der Vermieterwelt in Essen.',
  alternates: {
    canonical: 'https://ds-caravaning.de/',
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    url: 'https://ds-caravaning.de/',
    locale: 'de_DE',
    title: 'DS-Caravaning GmbH | Projekte rund um Wohnmobil- und Caravan-Vermietung',
    description:
      'Die DS-Caravaning GmbH steht hinter Dog-Camper, dem Caravan-Vermieter-Bund, Mein Wohnmobil-Vermieter und der Vermieterwelt in Essen.',
    images: [
      {
        url: '/images/luxury_camper_hero.jpg',
        width: 1200,
        height: 630,
        alt: 'DS-Caravaning GmbH — Projekte rund um Wohnmobil- und Caravan-Vermietung',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DS-Caravaning GmbH | Projekte rund um Wohnmobil- und Caravan-Vermietung',
    description:
      'Die DS-Caravaning GmbH steht hinter Dog-Camper, dem Caravan-Vermieter-Bund, Mein Wohnmobil-Vermieter und der Vermieterwelt in Essen.',
    images: ['/images/luxury_camper_hero.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'DS-Caravaning GmbH',
  url: 'https://ds-caravaning.de',
  logo: 'https://ds-caravaning.de/favicon.svg',
  founder: {
    '@type': 'Person',
    name: 'Detlef Scheer',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Wiesenstraße 48',
    postalCode: '41372',
    addressLocality: 'Niederkrüchten',
    addressCountry: 'DE',
  },
  sameAs: [
    'https://dog-camper.de',
    'https://caravan-vermieter-bund.de',
    'https://mein-wohnmobil-vermieter.de',
    'https://caravan-vermieter-bund.de/cvb-vermieterwelt',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="de-DE" className={`${dmSans.variable} ${leagueSpartan.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#FFFFFF] text-[#585828] antialiased selection:bg-[#A09048] selection:text-white">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
