import { AppIcon } from "@/components/AppIcon";
import { FeatureReveal } from "@/components/FeatureReveal";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { TimelapseShowcase } from "@/components/TimelapseShowcase";
import { getDictionary, isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { APP_STORE_URL } from "@/lib/media";
import { notFound } from "next/navigation";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const dict = await getDictionary(locale);
  const { hero, nav, features, showcase, download } = dict;

  return (
    <div className="bg-[#080c0a]">
      <nav className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 py-4 bg-gradient-to-b from-black/60 to-transparent">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href={localizedPath(locale)} className="flex items-center gap-3 group">
            <AppIcon
              size={36}
              className="opacity-90 group-hover:opacity-100 transition-opacity"
              style={{
                filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.45))",
              }}
            />
            <span className="text-sm font-medium tracking-wide text-white/90 group-hover:text-white transition-colors">
              PrimeLapse
            </span>
          </a>
          <div className="flex items-center gap-4 sm:gap-6 text-sm">
            <a
              href="#features"
              className="text-white/50 hover:text-white/90 transition-colors hidden sm:inline"
            >
              {nav.features}
            </a>
            <a
              href="#download"
              className="text-accent hover:text-accent-light transition-colors"
            >
              {nav.download}
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      <section className="relative min-h-screen flex flex-col items-center justify-end sm:justify-center overflow-hidden">
        <img
          src="/hero.jpg"
          alt={hero.imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#080c0a]" />

        <div className="relative z-10 flex flex-col items-center text-center px-5 sm:px-8 max-w-4xl mx-auto pb-28 sm:pb-0 pt-32">
          <AppIcon
            size={72}
            className="animate-fade-up mb-8 sm:mb-10"
            style={{
              filter:
                "drop-shadow(0 20px 40px rgba(0,0,0,0.5)) drop-shadow(0 0 40px rgba(0,0,0,0.35))",
            }}
          />

          <h1 className="animate-fade-up text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-white mb-5 sm:mb-6 drop-shadow-lg">
            PrimeLapse
            <br />
            <span className="text-white/75 text-3xl sm:text-4xl md:text-5xl">
              {hero.tagline}
            </span>
          </h1>

          <p className="animate-fade-up text-base sm:text-lg md:text-xl text-white/60 max-w-xl leading-relaxed mb-10 drop-shadow">
            {hero.description}
          </p>

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-fade-up inline-block opacity-95 hover:opacity-100 hover:scale-[1.03] transition-all duration-200"
            aria-label={hero.appStoreAria}
          >
            <img
              src={hero.appStoreBadge}
              alt={hero.appStoreAlt}
              className="h-11 sm:h-12"
            />
          </a>
        </div>
      </section>

      <section id="features" className="relative py-24 sm:py-32 md:py-40">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-20 sm:mb-28">
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
              {features.label}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
              {features.title}
            </h2>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {features.items.map((feature, i) => (
              <FeatureReveal key={feature.label}>
                <div
                  className="glass-panel rounded-2xl sm:rounded-3xl px-6 sm:px-10 py-8 sm:py-10"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <p className="text-accent text-xs sm:text-sm font-medium tracking-widest uppercase mb-3">
                    {feature.label}
                  </p>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-white/45 text-sm sm:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </FeatureReveal>
            ))}
          </div>
        </div>
      </section>

      <TimelapseShowcase
        label={showcase.label}
        title={showcase.title}
        playLabel={showcase.playLabel}
        replayLabel={showcase.replayLabel}
      />

      <section
        id="download"
        className="relative flex min-h-[52vh] flex-col items-center justify-center px-5 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-28 md:pt-40"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(31,199,117,0.12) 0%, transparent 60%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto text-center -translate-y-3 sm:-translate-y-4">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-3 sm:mb-4">
            {download.title}
          </h2>
          <p className="text-white/45 mb-8 text-base sm:text-lg sm:mb-9">
            {download.description}
          </p>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block opacity-95 hover:opacity-100 hover:scale-[1.03] transition-all duration-200"
            aria-label={download.appStoreAria}
          >
            <img
              src={hero.appStoreBadge}
              alt={download.appStoreAlt}
              className="h-12 sm:h-14 mx-auto"
            />
          </a>
        </div>
      </section>
    </div>
  );
}
