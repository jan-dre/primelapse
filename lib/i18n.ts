export const locales = ["de", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    features: string;
    download: string;
  };
  hero: {
    imageAlt: string;
    tagline: string;
    description: string;
    appStoreAria: string;
    appStoreAlt: string;
    appStoreBadge: string;
  };
  features: {
    label: string;
    title: string;
    items: Array<{
      label: string;
      title: string;
      description: string;
    }>;
  };
  showcase: {
    label: string;
    title: string;
    playLabel: string;
    replayLabel: string;
  };
  download: {
    title: string;
    description: string;
    appStoreAria: string;
    appStoreAlt: string;
  };
  footer: {
    imprint: string;
    privacy: string;
    terms: string;
    rights: string;
  };
  imprint: {
    title: string;
    publisher: string;
    postalAddress: string;
    contact: string;
    email: string;
  };
  cookies: {
    title: string;
    subtitle: string;
    sections: LegalSection[];
  };
  privacy: {
    title: string;
    subtitle: string;
    cookiePolicyLink: string;
    labels: {
      controller: string;
      provider: string;
      email: string;
      noCloud: string;
      exercise: string;
      appData: string;
      purchaseData: string;
      analyticsData: string;
      supportEmails: string;
    };
    sections: LegalSection[];
  };
  terms: {
    title: string;
    subtitle: string;
    labels: {
      provider: string;
      email: string;
    };
    sections: LegalSection[];
  };
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  switch (locale) {
    case "en":
      return (await import("@/messages/en")).default;
    default:
      return (await import("@/messages/de")).default;
  }
}

export function localizedPath(locale: Locale, path = ""): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function switchLocalePath(pathname: string, locale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = locale;
    return `/${segments.join("/")}`;
  }
  return localizedPath(locale, pathname);
}
