import { PostalAddress } from "@/components/PostalAddress";
import {
  ContentCard,
  ContentSection,
  PageHeading,
  PageLayout,
  textLinkClass,
} from "@/components/PageLayout";
import { LEGAL_PUBLISHER } from "@/lib/legal";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function ImprintPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const dict = await getDictionary(locale);

  return (
    <PageLayout locale={locale}>
      <PageHeading title={dict.imprint.title} />

      <ContentCard>
        <ContentSection title={dict.imprint.publisher}>
          <p>
            {LEGAL_PUBLISHER.name} ({LEGAL_PUBLISHER.role})
          </p>
        </ContentSection>

        <ContentSection title={dict.imprint.postalAddress}>
          <PostalAddress />
        </ContentSection>

        <ContentSection title={dict.imprint.contact}>
          <p>
            <strong>{dict.imprint.email}:</strong>{" "}
            <a
              href={`mailto:${LEGAL_PUBLISHER.email}`}
              className={textLinkClass}
            >
              {LEGAL_PUBLISHER.email}
            </a>
          </p>
        </ContentSection>
      </ContentCard>
    </PageLayout>
  );
}
