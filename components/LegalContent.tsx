import { ContentSection, textLinkClass } from "@/components/PageLayout";
import { LEGAL_PUBLISHER, LEGAL_PUBLISHER_LINE } from "@/lib/legal";
import type { Dictionary, LegalSection, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

type LegalReplacements = Record<string, string>;

function interpolate(text: string, replacements: LegalReplacements) {
  return text.replace(/\{\{(\w+)\}\}/g, (_, key: string) => replacements[key] ?? "");
}

function renderParagraph(
  text: string,
  replacements: LegalReplacements,
  locale: Locale,
  cookiePolicyLink?: string
) {
  const value = interpolate(text, replacements);

  if (cookiePolicyLink && value.includes("Cookie-Richtlinie")) {
    const [before, after] = value.split("Cookie-Richtlinie");
    return (
      <p>
        {before}
        <a href={localizedPath(locale, "/cookies")} className={textLinkClass}>
          {cookiePolicyLink}
        </a>
        {after}
      </p>
    );
  }

  if (cookiePolicyLink && value.includes("Cookie Policy")) {
    const [before, after] = value.split("Cookie Policy");
    return (
      <p>
        {before}
        <a href={localizedPath(locale, "/cookies")} className={textLinkClass}>
          {cookiePolicyLink}
        </a>
        {after}
      </p>
    );
  }

  if (value.includes(replacements.email)) {
    const parts = value.split(replacements.email);
    return (
      <p>
        {parts[0]}
        <a href={`mailto:${replacements.email}`} className={textLinkClass}>
          {replacements.email}
        </a>
        {parts[1]}
      </p>
    );
  }

  return <p>{value}</p>;
}

export function LegalSections({
  sections,
  replacements,
  locale,
  cookiePolicyLink,
}: {
  sections: LegalSection[];
  replacements: LegalReplacements;
  locale: Locale;
  cookiePolicyLink?: string;
}) {
  return (
    <>
      {sections.map((section) => (
        <ContentSection key={section.title} title={section.title}>
          {section.paragraphs?.map((paragraph) => (
            <div key={paragraph} className="mb-3 last:mb-0">
              {renderParagraph(paragraph, replacements, locale, cookiePolicyLink)}
            </div>
          ))}
          {section.list ? (
            <ul className="list-disc list-inside space-y-2">
              {section.list.map((item) => (
                <li key={item}>{interpolate(item, replacements)}</li>
              ))}
            </ul>
          ) : null}
        </ContentSection>
      ))}
    </>
  );
}

export function privacyReplacements(
  dict: Dictionary,
  publisherLine: string
): LegalReplacements {
  return {
    publisher: publisherLine,
    email: LEGAL_PUBLISHER.email,
    noCloud: dict.privacy.labels.noCloud,
    exercise: dict.privacy.labels.exercise,
    appData: dict.privacy.labels.appData,
    purchaseData: dict.privacy.labels.purchaseData,
    analyticsData: dict.privacy.labels.analyticsData,
    supportEmails: dict.privacy.labels.supportEmails,
    controller: dict.privacy.labels.controller,
    emailLabel: dict.privacy.labels.email,
    name: LEGAL_PUBLISHER.name,
    role: LEGAL_PUBLISHER.role,
  };
}

export function termsReplacements(
  dict: Dictionary,
  publisherLine: string
): LegalReplacements {
  return {
    publisher: publisherLine,
    email: LEGAL_PUBLISHER.email,
    provider: dict.terms.labels.provider,
    emailLabel: dict.terms.labels.email,
    name: LEGAL_PUBLISHER.name,
    role: LEGAL_PUBLISHER.role,
  };
}

export { LEGAL_PUBLISHER_LINE };
