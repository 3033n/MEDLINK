import { useEffect, useState } from "react";
import { CalendarDays, Clock3, GraduationCap } from "lucide-react";
import AppShell from "../components/AppShell.jsx";
import WeeklyCalendar from "../components/WeeklyCalendar.jsx";
import StatCard from "../components/StatCard.jsx";
import { apiRequest } from "../lib/api.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function PlanningPage() {
  const { t } = useLanguage();
  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/planning")
      .then(setSessions)
      .catch((requestError) => setError(requestError.message));
  }, []);

  const totalHours = sessions.reduce((sum, session) => {
    const start = new Date(session.startTime).getTime();
    const end = new Date(session.endTime).getTime();
    return sum + (end - start) / 3600000;
  }, 0);

  const subjects = new Set(sessions.map((item) => item.subject)).size;

  return (
    <AppShell title={t("planning.title")} subtitle={t("planning.subtitle")}>
      {error ? <p className="mb-4 text-sm text-rose-500">{error}</p> : null}

      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label={t("planning.totalSessions")} value={sessions.length} hint={t("planning.subtitle")} tone="blue" />
          <StatCard label={t("planning.hours")} value={`${totalHours.toFixed(1)}h`} hint={t("planning.summary")} tone="emerald" />
          <StatCard label={t("planning.subjects")} value={subjects} hint={t("planning.summaryBody")} tone="amber" />
        </div>

        <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-lg shadow-slate-100/80">
            <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-slate-950">
              {t("planning.summary")}
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              {t("planning.summaryBody")}
            </p>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                <p className="flex items-center gap-2 font-semibold text-slate-900">
                  <CalendarDays size={16} className="text-cyan-700" />
                  Weekly visibility
                </p>
                <p className="mt-2 leading-6">
                  Plan evening classes by subject and ensure every professor has a clear time block.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                <p className="flex items-center gap-2 font-semibold text-slate-900">
                  <Clock3 size={16} className="text-cyan-700" />
                  Session rhythm
                </p>
                <p className="mt-2 leading-6">
                  Keep a balanced cadence between tutoring hours and revision support.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                <p className="flex items-center gap-2 font-semibold text-slate-900">
                  <GraduationCap size={16} className="text-cyan-700" />
                  Pedagogical clarity
                </p>
                <p className="mt-2 leading-6">
                  Use the calendar to align subjects, teachers, rooms, and make-up requests.
                </p>
              </div>
            </div>
          </div>

          <WeeklyCalendar sessions={sessions} />
        </div>
      </div>
    </AppShell>
  );
}
