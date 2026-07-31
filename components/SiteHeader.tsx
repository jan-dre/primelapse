import { AppIcon } from "@/components/AppIcon";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { localizedPath, type Locale } from "@/lib/i18n";

export default function SiteHeader({ locale }: { locale: Locale }) {
  return (
    <header className="border-b border-white/[0.06] bg-[#080c0a]/80 backdrop-blur-xl">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
        <a href={localizedPath(locale)} className="flex items-center gap-3 group w-fit">
          <AppIcon
            size={36}
            className="opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span className="text-sm font-medium tracking-wide text-white/90 group-hover:text-white transition-colors">
            PrimeLapse
          </span>
        </a>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
