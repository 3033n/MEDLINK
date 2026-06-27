import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  ChartColumn,
  MessageSquareMore,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  UsersRound
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import BrandLogo from "../components/BrandLogo.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

const demoAccounts = [
  {
    role: "Admin",
    email: "admin@ecours.ma",
    password: "123456",
    note: "School operations, staffing, and activity oversight",
    icon: ShieldCheck,
    accent: "from-cyan-400 to-blue-500",
    badge: "Control tower"
  },
  {
    role: "Professor",
    email: "prof@ecours.ma",
    password: "123456",
    note: "Sessions, course uploads, attendance, and grading",
    icon: BookOpenCheck,
    accent: "from-emerald-400 to-teal-500",
    badge: "Teaching flow"
  },
  {
    role: "Parent",
    email: "parent@ecours.ma",
    password: "123456",
    note: "Attendance alerts, payments, and professor messaging",
    icon: UsersRound,
    accent: "from-amber-400 to-orange-500",
    badge: "Family view"
  },
  {
    role: "Student",
    email: "student@ecours.ma",
    password: "123456",
    note: "Planning, resources, and learning progress",
    icon: UserRoundCheck,
    accent: "from-fuchsia-400 to-violet-500",
    badge: "Learning hub"
  }
];

const highlights = [
  {
    icon: ShieldCheck,
    title: "Role-based access",
    body: "Parents, students, professors, and admins each get a focused space."
  },
  {
    icon: MessageSquareMore,
    title: "Connected families",
    body: "Messaging and absence alerts keep communication transparent."
  },
  {
    icon: ChartColumn,
    title: "Performance insight",
    body: "Track grades evolution and detect support needs early."
  }
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { language, setLanguage, t, direction, languages } = useLanguage();
  const [form, setForm] = useState({
    email: "admin@ecours.ma",
    password: "123456"
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(form);
      navigate("/");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10" dir={direction}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.2),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.16),_transparent_24%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative grid w-full max-w-7xl overflow-hidden rounded-[36px] border border-white/60 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.12)] lg:grid-cols-[1.15fr_0.85fr]"
      >
        <section className="relative overflow-hidden bg-slate-950 p-8 text-white md:p-12">
          <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.28),_transparent_46%)]" />
          <div className="relative">
            <BrandLogo theme="dark" />

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                <Sparkles size={16} />
                {t("login.badge")}
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                <span>{t("common.language")}</span>
                <select
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  className="bg-transparent text-cyan-200 outline-none"
                >
                  {languages.map((item) => (
                    <option key={item.code} value={item.code} className="text-slate-950">
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8 rounded-[30px] border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">
                    {t("login.chooseWorkspace")}
                  </p>
                  <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-semibold">
                    {t("login.workspaceSubtitle")}
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  <BriefcaseBusiness size={16} className="text-cyan-300" />
                  {t("login.demoReady")}
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {demoAccounts.map((account, index) => {
                  const Icon = account.icon;

                  return (
                    <motion.button
                      key={account.role}
                      type="button"
                      onClick={() => setForm({ email: account.email, password: account.password })}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-slate-900/40 p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-900/65"
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.12),_transparent_34%)] opacity-0 transition group-hover:opacity-100" />

                      <div className="relative">
                        <div className="flex items-start justify-between gap-4">
                          <div
                            className={`inline-flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-br ${account.accent} text-slate-950 shadow-lg shadow-black/20`}
                          >
                            <Icon size={24} />
                          </div>
                          <div>
                            <p className="font-['Space_Grotesk'] text-xl font-semibold">
                              {account.role}
                            </p>
                            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-slate-500">
                              {t("login.accessPreset")}
                            </p>
                          </div>
                          <div className="ml-auto flex items-start">
                            <ArrowRight
                              size={18}
                              className="mt-1 text-cyan-200 transition group-hover:translate-x-1"
                            />
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-4">
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-slate-300">
                            {t(`login.roles.${account.role}.badge`, account.badge)}
                          </span>
                          <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">
                            {t("common.clickToContinue")}
                          </p>
                        </div>

                        <p className="mt-5 text-sm leading-6 text-slate-300">
                          {t(`login.roles.${account.role}.note`, account.note)}
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-500">
                          <span className="inline-block h-2 w-2 rounded-full bg-cyan-300" />
                          {t("login.roleWorkspaceReady")}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <h1 className="mt-8 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight md:text-6xl">
              {t("login.title")}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300">
              {t("login.intro")}
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                const key = index === 0 ? "access" : index === 1 ? "families" : "insight";

                return (
                  <div
                    key={item.title}
                    className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur"
                  >
                    <div className="inline-flex rounded-2xl bg-cyan-400/15 p-3 text-cyan-200">
                      <Icon size={18} />
                    </div>
                    <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-semibold">
                      {t(`login.highlights.${key}.0`, item.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {t(`login.highlights.${key}.1`, item.body)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-700">{t("login.secureAccess")}</p>
          <h2 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold text-slate-950 md:text-4xl">
            {t("login.enterPlatform")}
          </h2>
          <p className="mt-3 max-w-md text-slate-500">
            {t("login.loginHint")}
          </p>

          <div className="mt-8 rounded-[28px] border border-slate-100 bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-900">{t("login.quickAccess")}</p>
            <p className="mt-2 text-sm text-slate-500">
              {t("login.quickAccessHint")}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-600">{t("login.email")}</label>
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-600">{t("login.password")}</label>
              <input
                type="password"
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({ ...current, password: event.target.value }))
                }
                className="w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-cyan-500"
              />
            </div>

            {error ? <p className="text-sm text-rose-500">{error}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-[22px] bg-slate-950 px-5 py-4 font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
            >
              {loading ? t("login.connecting") : t("login.openWorkspace")}
              <ArrowRight size={18} />
            </button>
          </form>
        </section>
      </motion.div>
    </div>
  );
}
