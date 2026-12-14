import { LegalSections } from "@/components/LegalContent";
import { ContentCard, PageHeading, PageLayout } from "@/components/PageLayout";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function PrivacyPage({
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
      <PageHeading title={dict.privacy.title} subtitle={dict.privacy.subtitle} />

      <ContentCard>
        <LegalSections
          sections={dict.privacy.sections}
          locale={locale}
        />
      </ContentCard>
    </PageLayout>
  );
}
