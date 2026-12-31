import type { Metadata } from "next";

export const SITE_URL = "https://petrasailer.com";
/** Staging und Vorschauen (siehe netlify.toml): nicht in Suchmaschinen, keine Umami-Zählung. */
export const IS_PREVIEW = Boolean(process.env.NEXT_PUBLIC_VORSCHAU);
export const SITE_NAME = "Petra Sailer – Dem Eigenen Folgen";
// Petra arbeitet online für alle Deutschsprachigen (Entscheidung 1.11.2026)
const GERMAN_SPEAKING_COUNTRIES = [
  { "@type": "Country", name: "Deutschland" },
  { "@type": "Country", name: "Österreich" },
  { "@type": "Country", name: "Schweiz" },
];

export const PERSON_ID = `${SITE_URL}/#petra-sailer`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
// Vorschaubilder für WhatsApp & Co. (1200 × 630), mit Petra am 30.10.2026 abgestimmt
export const SOCIAL_IMAGE = `${SITE_URL}/og-allgemein-warm.png`;
export const HOME_SOCIAL_IMAGE = `${SITE_URL}/og-startseite-warm.png`;
export const CLARITY_SOCIAL_IMAGE = `${SITE_URL}/og-klarheitssitzung-warm.png`;
export const REALLY_YOURS_SOCIAL_IMAGE = `${SITE_URL}/og-wirklich-deins-warm.png`;
export const ABOUT_SOCIAL_IMAGE = `${SITE_URL}/og-ueber-mich-warm.png`;

type PageMetadataOptions = {
  title: string;
  /** Titel ohne den Zusatz „| Petra Sailer“, etwa für die Startseite. */
  absoluteTitle?: boolean;
  description: string;
  path: string;
  noIndex?: boolean;
  socialDescription?: string;
  socialImage?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
};

type Breadcrumb = {
  name: string;
  path: string;
};

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  noIndex = false,
  socialDescription,
  socialImage = {
    url: SOCIAL_IMAGE,
    width: 1200,
    height: 630,
    alt: "Petra Sailer lacht. Daneben steht: Dem Eigenen Folgen.",
  },
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle ? title : `${title} | Petra Sailer`;
  const resolvedSocialDescription = socialDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "de_DE",
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description: resolvedSocialDescription,
      images: [
        {
          ...socialImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: resolvedSocialDescription,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
    robots: noIndex || IS_PREVIEW
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Petra Sailer",
      url: SITE_URL,
      image: absoluteUrl("/petra-sailer-portrait.jpg"),
      email: "kontakt@petrasailer.com",
      telephone: "+49 1515 5348727",
      jobTitle: "Klarheitscoach",
      knowsLanguage: "de",
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "de-DE",
      publisher: { "@id": PERSON_ID },
    },
  ],
};

function breadcrumbGraph(items: Breadcrumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function pageGraph({
  path,
  name,
  description,
  type = "WebPage",
  breadcrumbs,
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  breadcrumbs?: Breadcrumb[];
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "de-DE",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
      },
      ...(breadcrumbs ? [breadcrumbGraph(breadcrumbs)] : []),
    ],
  };
}

export function serviceGraph({
  path,
  name,
  description,
  serviceType,
  offers = [],
}: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  /** Preise in Euro inkl. MwSt., so wie sie auf der Seite stehen */
  offers?: Array<{ name: string; price: number; url: string }>;
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "de-DE",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        description,
        serviceType,
        url,
        provider: { "@id": PERSON_ID },
        areaServed: GERMAN_SPEAKING_COUNTRIES,
        availableChannel: { "@type": "ServiceChannel", serviceUrl: url, name: "Online per Video" },
        ...(offers.length
          ? {
              offers: offers.map((offer) => ({
                "@type": "Offer",
                name: offer.name,
                price: offer.price.toFixed(2),
                priceCurrency: "EUR",
                url: offer.url,
                availability: "https://schema.org/InStock",
              })),
            }
          : {}),
      },
      breadcrumbGraph([
        { name: "Startseite", path: "/" },
        { name, path },
      ]),
    ],
  };
}

export function faqGraph(entries: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}
