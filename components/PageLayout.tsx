import SiteHeader from "./SiteHeader";
import type { Locale } from "@/lib/i18n";

type PageLayoutProps = {
  children: React.ReactNode;
  locale: Locale;
  maxWidth?: "3xl" | "4xl";
};

export function PageLayout({
  children,
  locale,
  maxWidth = "4xl",
}: PageLayoutProps) {
  const widthClass = maxWidth === "3xl" ? "max-w-3xl" : "max-w-4xl";

  return (
    <div className="min-h-screen bg-[#080c0a]">
      <SiteHeader locale={locale} />
      <section className="py-16 sm:py-20 px-5 sm:px-8">
        <div className={`${widthClass} mx-auto`}>{children}</div>
      </section>
    </div>
  );
}

export function PageHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <>
      <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-6 text-center tracking-tight">
        {title}
      </h1>
      {subtitle ? (
        <p className="text-base text-white/45 mb-10 text-center">{subtitle}</p>
      ) : null}
    </>
  );
}

export function ContentCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-10 mb-8">
      <div className="space-y-8 text-white/60 text-sm sm:text-base leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export function ContentSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-lg sm:text-xl font-semibold text-white mb-3">
        {title}
      </h2>
      <div className="text-white/60 [&_strong]:text-white/80">
        {children}
      </div>
    </div>
  );
}

export const textLinkClass =
  "text-accent hover:text-accent-light transition-colors";
