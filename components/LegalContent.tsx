import { ContentSection, textLinkClass } from "@/components/PageLayout";
import { LEGAL_PUBLISHER } from "@/lib/legal";
import type { LegalSection, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

type LegalLink = { label: string; href: string };

function legalLinks(locale: Locale): Record<string, LegalLink> {
  const { email } = LEGAL_PUBLISHER;
  const internalLink = (path: string) => {
    const href = localizedPath(locale, path);
    return { label: `https://primelapse.app${href}`, href };
  };
  const externalLink = (href: string) => ({ label: href, href });

  return {
    email: { label: email, href: `mailto:${email}` },
    website: { label: "https://primelapse.app", href: localizedPath(locale) },
    imprint: internalLink("/imprint"),
    privacy: internalLink("/privacy"),
    cookiePolicy: internalLink("/cookies"),
    appleEula: externalLink("https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"),
    appleSubscriptions: externalLink("https://apps.apple.com/account/subscriptions"),
    appleRefunds: externalLink("https://reportaproblem.apple.com/"),
    applePrivacy: externalLink("https://www.apple.com/legal/privacy/"),
    mixpanelPrivacy: externalLink("https://mixpanel.com/legal/privacy-policy/"),
    mixpanelDpa: externalLink("https://mixpanel.com/legal/dpa/"),
    revenueCatPrivacy: externalLink("https://www.revenuecat.com/privacy/"),
    revenueCatDpa: externalLink("https://www.revenuecat.com/dpa"),
    vercelPrivacy: externalLink("https://vercel.com/legal/privacy-policy"),
    vercelDpa: externalLink("https://vercel.com/legal/dpa"),
    infomaniak: externalLink("https://www.infomaniak.com/"),
    swissAuthority: externalLink("https://www.edoeb.admin.ch"),
  };
}

export function LegalSections({
  sections,
  locale,
}: {
  sections: LegalSection[];
  locale: Locale;
}) {
  const links = legalLinks(locale);

  function renderText(text: string) {
    return text.split(/(\{\{\w+\}\}|\*\*[^*]+\*\*)/g).map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }

      if (!part.startsWith("{{") || !part.endsWith("}}")) return part;

      const link = links[part.slice(2, -2)];
      if (!link) return part;

      return (
        <a key={index} href={link.href} className={`${textLinkClass} [overflow-wrap:anywhere]`}>
          {link.label}
        </a>
      );
    });
  }

  return (
    <>
      {sections.map((section) => (
        <ContentSection key={section.title} title={section.title}>
          <div className="space-y-3">
            {section.blocks.map((block) => {
              if (typeof block === "string") {
                return <p key={block} className="whitespace-pre-line">{renderText(block)}</p>;
              }

              if (Array.isArray(block)) {
                return (
                  <ul key={block[0]} className="list-disc list-inside space-y-2">
                    {block.map((item) => (
                      <li key={item}>{renderText(item)}</li>
                    ))}
                  </ul>
                );
              }

              const Heading = block.level === 3 ? "h3" : "h4";
              const style = block.level === 3 ? "pt-3 font-semibold text-white" : "font-semibold text-white/80";
              return <Heading key={block.heading} className={style}>{block.heading}</Heading>;
            })}
          </div>
        </ContentSection>
      ))}
    </>
  );
}
