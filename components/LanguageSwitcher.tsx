"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, switchLocalePath, type Locale } from "@/lib/i18n";

const localeLabels: Record<Locale, string> = {
  de: "DE",
  en: "EN",
};

export function LanguageSwitcher() {
  const pathname = usePathname();
  const currentLocale = pathname.split("/").filter(Boolean)[0];
  const activeLocale = isLocale(currentLocale) ? currentLocale : "de";

  return (
    <div className="flex items-center gap-1 text-xs font-medium">
      {(["de", "en"] as const).map((locale) => {
        const isActive = locale === activeLocale;
        return (
          <Link
            key={locale}
            href={switchLocalePath(pathname, locale)}
            className={`px-2 py-1 rounded-md transition-colors ${
              isActive
                ? "text-white bg-white/10"
                : "text-white/40 hover:text-white/80"
            }`}
            aria-current={isActive ? "page" : undefined}
          >
            {localeLabels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
