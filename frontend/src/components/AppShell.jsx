import { Link, useLocation } from "react-router-dom";
import {
  Bell,
  Calendar,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import BrandLogo from "./BrandLogo.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

const navItems = [
  { to: "/", key: "common.dashboard", fallback: "Dashboard", icon: LayoutDashboard },
  { to: "/planning", key: "common.planning", fallback: "Planning", icon: Calendar },
  { to: "/chat", key: "common.messages", fallback: "Messages", icon: MessageSquare }
];

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function AppShell({ title, subtitle, children }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { language, setLanguage, t, direction, languages } = useLanguage();
  const finalNavItems =
    user?.role === "admin"
      ? [...navItems, { to: "/management", key: "common.management", fallback: "Management", icon: Bell }]
      : navItems;

  return (
    <div className="min-h-screen px-3 py-3 md:px-5" dir={direction}>
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1600px] gap-4 lg:flex-row">
        <aside className="hidden w-[300px] shrink-0 flex-col justify-between rounded-[32px] bg-slate-950 px-6 py-7 text-white shadow-2xl shadow-slate-950/20 lg:flex">
          <div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <div className="flex items-start justify-between gap-4">
                <BrandLogo theme="dark" compact />
                <div className="rounded-2xl bg-cyan-400/15 p-3 text-cyan-200">
                  <Sparkles size={18} />
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-300">
                {t("brand.tagline")}
              </p>
            </div>

            <div className="mt-6 rounded-[28px] border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 font-['Space_Grotesk'] text-lg font-bold text-slate-950">
                  {getInitials(user?.fullName || "EC")}
                </div>
                <div>
                  <p className="text-sm font-semibold">{user?.fullName}</p>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                    {user?.role}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/5 p-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Status</p>
                  <p className="mt-2 text-sm font-semibold text-emerald-300">{t("nav.connected")}</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Alerts</p>
                  <p className="mt-2 text-sm font-semibold text-cyan-200">{t("nav.sync")}</p>
                </div>
              </div>
            </div>

            <nav className="mt-6 space-y-2">
              {finalNavItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 transition ${
                      active
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950"
                        : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <Icon size={18} />
                      {t(item.key, item.fallback)}
                    </span>
                    <ChevronRight size={16} className={active ? "opacity-100" : "opacity-40"} />
                  </Link>
                );
              })}
            </nav>
          </div>

          <button
            onClick={logout}
            className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} />
            {t("common.logout")}
          </button>
        </aside>

        <main className="flex-1">
          <div className="mb-4 flex gap-2 overflow-x-auto rounded-[28px] bg-white/70 p-2 shadow-lg shadow-slate-200/60 backdrop-blur lg:hidden">
            {finalNavItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex min-w-fit items-center gap-2 rounded-2xl px-4 py-3 text-sm ${
                    active ? "bg-slate-950 text-white" : "text-slate-600"
                  }`}
                >
                  <Icon size={16} />
                  {t(item.key, item.fallback)}
                </Link>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel min-h-full overflow-hidden p-5 md:p-8"
          >
            <div className="relative overflow-hidden rounded-[30px] bg-slate-950 px-5 py-6 text-white md:px-7">
              <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.28),_transparent_48%)]" />
              <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.36em] text-cyan-300">{title}</p>
                  <h2 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold md:text-4xl">
                    {subtitle}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                    {t("nav.summary")}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{t("common.language")}</p>
                    <select
                      value={language}
                      onChange={(event) => setLanguage(event.target.value)}
                      className="mt-1 bg-transparent text-sm font-semibold text-white outline-none"
                    >
                      {languages.map((item) => (
                        <option key={item.code} value={item.code} className="text-slate-950">
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{t("common.role")}</p>
                    <p className="mt-1 text-sm font-semibold capitalize">{user?.role}</p>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-cyan-100">
                    <Bell size={18} />
                    <div>
                      <p className="text-sm font-semibold">{user?.fullName}</p>
                      <p className="text-xs text-cyan-200">{t("nav.live")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">{children}</div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
