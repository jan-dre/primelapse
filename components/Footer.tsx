import { AppIcon } from "@/components/AppIcon";
import { LEGAL_PUBLISHER } from "@/lib/legal";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

export default function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <footer className="border-t border-white/[0.06] bg-[#080c0a] py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
          <div className="flex items-center gap-3">
            <AppIcon size={32} className="opacity-80" />
            <span className="text-sm text-white/50">PrimeLapse</span>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a
              href={localizedPath(locale, "/imprint")}
              className="text-white/40 hover:text-white/80 transition-colors"
            >
              {dict.footer.imprint}
            </a>
            <a
              href={localizedPath(locale, "/privacy")}
              className="text-white/40 hover:text-white/80 transition-colors"
            >
              {dict.footer.privacy}
            </a>
            <a
              href={localizedPath(locale, "/terms")}
              className="text-white/40 hover:text-white/80 transition-colors"
            >
              {dict.footer.terms}
            </a>
          </nav>
        </div>

        <p className="mt-8 text-xs text-white/25 text-center sm:text-left">
          © {new Date().getFullYear()} {LEGAL_PUBLISHER.name}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
