import { useLanguage } from "../context/LanguageContext.jsx";

export default function BrandLogo({ theme = "dark", compact = false }) {
  const { t } = useLanguage();
  const isDark = theme === "dark";
  const textPrimary = isDark ? "text-white" : "text-slate-950";
  const textSecondary = isDark ? "text-cyan-200" : "text-cyan-700";
  const ringStyle = isDark
    ? "border-white/10 bg-white/5"
    : "border-cyan-100 bg-white shadow-lg shadow-cyan-100/60";

  return (
    <div className="flex items-center gap-4">
      <div
        className={`relative flex h-14 w-14 items-center justify-center rounded-[22px] border ${ringStyle}`}
      >
        <div className="absolute inset-2 rounded-[16px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 opacity-90" />
        <div className="relative flex h-8 w-8 items-center justify-center rounded-[12px] bg-slate-950/90 text-sm font-bold text-white">
          EC
        </div>
      </div>

      <div>
        <p className={`text-[11px] uppercase tracking-[0.36em] ${textSecondary}`}>E-COURS</p>
        <h1 className={`mt-1 font-['Space_Grotesk'] text-xl font-bold ${textPrimary}`}>
          Smart Platform
        </h1>
        {!compact ? (
          <p className={`mt-1 text-sm ${isDark ? "text-slate-300" : "text-slate-500"}`}>
            {t("brand.tagline")}
          </p>
        ) : null}
      </div>
    </div>
  );
}
