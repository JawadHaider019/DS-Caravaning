/**
 * DS-Caravaning GmbH — Website Content & Data
 */

export const siteContent = {
  // --------------------------------------------------------------------------
  // 1. UNTERNEHMENSDATEN & KONTAKT
  // --------------------------------------------------------------------------
  company: {
    name: 'DS-Caravaning GmbH',
    shortName: 'DS-Caravaning',
    managingDirector: 'Detlef Scheer',
    street: 'Wiesenstraße 48',
    postalCity: '41372 Niederkrüchten',
    country: 'Deutschland',
    hrb: 'HRB 19235',
    registerCourt: 'Amtsgericht Krefeld',
    vatId: 'DE329543959',
    // Das Copyright-Jahr wird im Footer automatisch ermittelt.
  },

  email: {
    user: 'info',
    domain: 'ds-caravaning.de',
    subject: 'Anfrage über die Website',
    // Ziel der "E-Mail schreiben"-Buttons:
    //   'gmail'  → Gmail-Compose-Fenster im neuen Tab
    //   'client' → Standard-Mailprogramm des Geräts (mailto:)
    // Hinweis: 'gmail' zwingt auch Outlook-, GMX- oder Web.de-Nutzer zu Gmail
    // und verlangt einen angemeldeten Google-Account.
    composeWith: 'gmail',
  },

  // --------------------------------------------------------------------------
  // 1b. RECHTLICHE ANGABEN (Impressum & Datenschutzerklärung)
  // --------------------------------------------------------------------------
  //
  // ⚠️  VOR DEM LIVE-GANG AUSFÜLLEN
  //
  // Alle mit «...» markierten Werte sind Platzhalter und erscheinen sonst
  // wörtlich auf der Website. Die Felder unter `hosting` stehen im
  // Hosting-Vertrag bzw. im Auftragsverarbeitungsvertrag (AVV) des Anbieters.
  //
  // Dieser Text ist ein sorgfältig erstellter Entwurf, aber keine
  // Rechtsberatung — bitte vor der Veröffentlichung anwaltlich prüfen lassen.
  // --------------------------------------------------------------------------
  legal: {
    // Optional. Leer lassen, wenn keine Telefonnummer veröffentlicht werden
    // soll — Impressum und Datenschutz blenden die Zeile dann aus.
    phone: '',

    hosting: {
      // z. B. 'Hetzner Online GmbH', 'IONOS SE', 'Netlify, Inc.'
      provider: '«BITTE AUSFÜLLEN: Name des Hosting-Anbieters»',
      // Vollständige Anschrift des Anbieters, einzeilig.
      address: '«BITTE AUSFÜLLEN: Anschrift des Hosting-Anbieters»',
      // Link zur Datenschutzerklärung des Anbieters.
      privacyUrl: '«BITTE AUSFÜLLEN: URL der Datenschutzerklärung des Anbieters»',
      // Speicherdauer der Server-Logfiles laut Anbieter, z. B. '7 Tage'.
      logRetention: '«BITTE AUSFÜLLEN: Speicherdauer der Server-Logfiles»',
      // Serverstandort, z. B. 'Deutschland' oder 'Europäische Union'.
      serverLocation: '«BITTE AUSFÜLLEN: Serverstandort»',
    },

    // Zuständige Aufsichtsbehörde (Sitz des Unternehmens = Nordrhein-Westfalen).
    // Bitte Anschrift vor dem Live-Gang auf Aktualität prüfen.
    supervisoryAuthority: {
      name: 'Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen',
      address: 'Kavalleriestraße 2–4, 40213 Düsseldorf',
      url: 'https://www.ldi.nrw.de',
    },

    // Erscheint als „Stand“ unter der Datenschutzerklärung.
    privacyPolicyDate: '«BITTE AUSFÜLLEN: Stand, z. B. Dezember 2026»',
  },

  // --------------------------------------------------------------------------
  // 2. NAVIGATION (Header)
  // --------------------------------------------------------------------------
  navigation: {
    links: [
      { id: 'ueber-uns', label: 'Über uns' },
      { id: 'projekte', label: 'Projekte' },
      { id: 'kontakt', label: 'Kontakt' },
    ],
    ctaLabel: 'E-Mail schreiben',
  },

  // --------------------------------------------------------------------------
  // 3. HERO-BEREICH (Top Section)
  // --------------------------------------------------------------------------
  hero: {
    badge: 'Niederrhein · Seit 2015',
    headlineMain: 'DS-Caravaning',
    headlineAccent: 'GmbH',
    subline: 'Projekte rund um Wohnmobil- und Caravan-Vermietung',
    description:
      'Unter dem Dach der DS-Caravaning GmbH bündelt Geschäftsführer Detlef Scheer spezialisierte Projekte für Reisemobil- und Caravan-Vermieter sowie Urlauber in ganz Deutschland.',
    primaryCta: 'Projekte ansehen',
    secondaryCta: 'Kontakt aufnehmen',
    image: '/images/ds_caravaning_hero.jpg',
    imageAlt: 'Modernes Reisemobil der DS-Caravaning GmbH auf Reisen',
    floatingTagTitle: 'Detlef Scheer',
    floatingTagSubtitle: 'Geschäftsführer · Niederkrüchten',
  },

  // --------------------------------------------------------------------------
  // 4. ÜBER UNS (About Section)
  // --------------------------------------------------------------------------
  about: {
    tag: 'Über das Unternehmen',
    heading: 'Über uns',
    text: 'Die DS-Caravaning GmbH ist das Unternehmen hinter mehreren Projekten rund um die Caravan-Vermietung. Geschäftsführer Detlef Scheer vermietet seit 2015 selbst Wohnmobile und Wohnwagen und unterstützt heute mit dem Caravan-Vermieter-Bund Vermieter in ganz Deutschland.',
    highlights: [
      {
        label: 'Erfahrung',
        title: 'Vermietung seit 2015',
        description: 'Eigene Praxis in der Wohnmobil- und Caravan-Vermietung am Niederrhein.',
      },
      {
        label: 'Netzwerk',
        title: 'Vermieter-Netzwerk in ganz Deutschland',
        description: 'Unterstützung, Wissen und starke Partner über den Caravan-Vermieter-Bund.',
      },
      {
        label: 'Messe',
        title: 'Vermieterwelt 2027 in Essen',
        description: 'Neue Sonderfläche auf der Reise + Camping in Halle 2 der Messe Essen.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. PROJEKTE (Main Section — 5 Cards, leicht erweiterbar)
  // --------------------------------------------------------------------------
  projects: {
    tag: 'Portfolio & Plattformen',
    heading: 'Unsere Projekte',
    intro:
      'Von der praxiserprobten Wohnmobilvermietung am Niederrhein über das bundesweite Branchennetzwerk und spezialisierte Portale bis hin zur Vermieterwelt auf der Messe Essen: Entdecken Sie unsere vielseitigen Initiativen, Plattformen und Services rund um das moderne Caravaning.',
    buttonLabel: 'Zur Website',
    items: [
      {
        id: 'dog-camper',
        category: 'Vermietung',
        title: 'Dog-Camper',
        description:
          'Spezialisierte Wohnmobil- und Caravanvermietung am Niederrhein und rund um Düsseldorf, bei der Hunde willkommene Ehrengäste sind. Dein Hund reist kostenlos mit – inklusive hundegerechter Ausstattung und persönlicher Einweisung.',
        image: '/images/hero_motorhome_handover.jpg',
        imageAlt: 'Dog-Camper Wohnmobilvermietung am Niederrhein',
        links: [
          {
            label: 'Zur Website',
            url: 'https://dog-camper.de',
          },
        ],
      },
      {
        id: 'cvb',
        category: 'Netzwerk',
        title: 'Caravan-Vermieter-Bund',
        description:
          'Das bundesweite Branchennetzwerk für professionelle Wohnmobil- und Wohnwagenvermieter. Bietet maßgeschneiderte Flottenversicherungen, praxiserprobte BGB-Vertragsmuster, regelmäßige Fach-Webinare und eine starke Gemeinschaft.',
        image: '/images/luxury_motorhome_alps.jpg',
        imageAlt: 'Caravan-Vermieter-Bund (CVB) Netzwerk für Vermieter',
        links: [
          {
            label: 'Zur Website',
            url: 'https://caravan-vermieter-bund.de',
          },
        ],
      },
      {
        id: 'mein-wohnmobil-vermieter',
        category: 'Portal',
        title: 'Mein Wohnmobil-Vermieter',
        description:
          'Das reichweitenstarke Vermieterportal des CVB: Finde geprüfte Vermieter und moderne Fahrzeuge in ganz Deutschland. Schnell, transparent und ohne versteckte Buchungsgebühren – mit direktem Draht zum Vermieter vor Ort.',
        image: '/images/camper_digital_cockpit.jpg',
        imageAlt: 'Mein Wohnmobil-Vermieter Portal des CVB',
        links: [
          {
            label: 'Zur Website',
            url: 'https://mein-wohnmobil-vermieter.de',
          },
        ],
      },
      {
        id: 'vermieterwelt-essen',
        category: 'Messe',
        title: 'Vermieterwelt, Essen',
        description:
          'Die neue 600 m² große Sonderfläche in Halle 2 der Reise + Camping, 24. bis 28. Februar 2027 auf der Messe Essen. Ein hochkarätiger Branchentreffpunkt für gewerbliche Vermieter, Industriepartner und interessierte Messegäste.',
        image: '/images/luxury_cockpit_tablet.jpg',
        imageAlt: 'Vermieterwelt Sonderfläche auf der Reise + Camping in Essen',
        links: [
          {
            label: 'Zur Website',
            url: 'https://caravan-vermieter-bund.de/cvb-vermieterwelt',
          },
        ],
      },
      {
        id: 'facebook-projekte',
        category: 'Social Media',
        title: 'Weitere Projekte auf Facebook',
        // Kürzer gehalten als die übrigen Karten, weil darunter noch die
        // Gruppenliste folgt und alle Karten gleich hoch gestreckt werden.
        description:
          'Einblicke, Community-Diskussionen und Branchen-News — direkt auf Facebook.',
        image: '/images/ds_caravaning_hero.jpg',
        imageAlt: 'Weitere Projekte der DS-Caravaning GmbH auf Facebook',
        links: [
          {
            label: 'Zur Facebook-Seite',
            url: 'https://www.facebook.com/caravanvermieterbund',
          },
        ],
        // Zusätzliche Linkliste, die nur auf dieser Karte erscheint.
        // `note` ist optional und wird als kleiner Zusatz hinter dem Namen gezeigt.
        groupsTitle: 'Unsere Facebook-Gruppen',
        groups: [
          {
            label: 'Marktplatz',
            // Kurz halten: erscheint direkt im Chip, lange Zusätze machen die Karte höher.
            note: 'mit Campuna',
            url: 'https://www.facebook.com/groups/448120630711879',
          },
          {
            label: 'Wellness-Stellplatz',
            url: 'https://www.facebook.com/groups/WellnessStellplatz',
          },
          {
            label: 'Womo-Vermieter-Vorstellung',
            url: 'https://www.facebook.com/groups/WomoVermieterVorstellung',
          },
          {
            label: 'Stellplatz-Info',
            url: 'https://www.facebook.com/groups/Stellplatzinfo',
          },
          {
            label: 'Stellplatz-Vorstellungen',
            url: 'https://www.facebook.com/groups/Stellplatzvorstellungen',
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. KONTAKT (Contact Section — Email only, no form)
  // --------------------------------------------------------------------------
  contact: {
    tag: 'Direkter Kontakt',
    heading: 'Kontakt',
    text: 'Du hast eine Frage, eine Idee oder möchtest zusammenarbeiten? Schreib uns einfach eine E-Mail.',
    buttonLabel: 'E-Mail schreiben',
    addressTitle: 'Unternehmenssitz',
  },

  // --------------------------------------------------------------------------
  // 7. FOOTER
  // --------------------------------------------------------------------------
  footer: {
    description:
      'Die DS-Caravaning GmbH vereint spezialisierte Projekte rund um die Wohnmobil- und Caravan-Vermietung — vom eigenen Verleih am Niederrhein bis zum bundesweiten Vermieter-Netzwerk.',
    cvbPartnerUrl: 'https://caravan-vermieter-bund.de',
    cvbLogo: '/images/cvb_caravan_vermieter_bund_logo.png',
    cvbLogoAlt: 'Caravan-Vermieter-Bund (CVB) Logo',
    legalLinks: [
      { label: 'Impressum', href: '/impressum' },
      { label: 'Datenschutzerklärung', href: '/datenschutz' },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. 404-SEITE
  // --------------------------------------------------------------------------
  notFound: {
    code: '404',
    heading: 'Seite nicht gefunden',
    text: 'Diese Seite gibt es nicht. Hier geht es zurück zur Startseite.',
    buttonLabel: 'Zur Startseite',
  },
};
