import { useEffect, useState } from "react";
import {
  Activity,
  BadgeCheck,
  BookOpen,
  CalendarRange,
  CircleAlert,
  CreditCard,
  GraduationCap,
  MessagesSquare,
  Users
} from "lucide-react";
import AppShell from "../components/AppShell.jsx";
import StatCard from "../components/StatCard.jsx";
import PerformanceChart from "../components/PerformanceChart.jsx";
import { apiRequest } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function SectionCard({ title, subtitle, children, action }) {
  return (
    <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-lg shadow-slate-100/80">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-slate-950">{title}</h3>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-400">
      {text}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/dashboard")
      .then(setData)
      .catch((requestError) => setError(requestError.message));
  }, []);

  const role = user?.role;
  const firstChild = data.children?.[0];
  const stats = data.stats || {};

  return (
    <AppShell title="Overview" subtitle={`${role || "User"} command center`}>
      {error ? <p className="mb-4 text-sm text-rose-500">{error}</p> : null}

      {role === "admin" ? (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Students" value={stats.students || 0} hint="Linked learners" tone="blue" />
            <StatCard label="Professors" value={stats.professors || 0} hint="Teaching staff" tone="emerald" />
            <StatCard label="Sessions" value={stats.sessions || 0} hint="Scheduled learning slots" tone="amber" />
            <StatCard label="Absences" value={stats.absences || 0} hint="Alerted attendance events" tone="slate" />
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
            <SectionCard
              title="Institution health"
              subtitle="A strategic view of operational balance across the platform."
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[24px] bg-slate-950 p-5 text-white">
                  <div className="flex items-center gap-3">
                    <Users size={18} className="text-cyan-300" />
                    <p className="font-semibold">Enrollment activity</p>
                  </div>
                  <p className="mt-4 text-4xl font-['Space_Grotesk'] font-bold">
                    {stats.students || 0}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Active student records available for evening-course monitoring.
                  </p>
                </div>
                <div className="rounded-[24px] bg-cyan-50 p-5">
                  <div className="flex items-center gap-3">
                    <Activity size={18} className="text-cyan-700" />
                    <p className="font-semibold text-slate-950">Operational focus</p>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    <li>Track absences faster to improve parent trust.</li>
                    <li>Review session coverage and professor allocation.</li>
                    <li>Scale support sessions for low-performing learners.</li>
                  </ul>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Admin priorities" subtitle="Suggested next actions for leadership">
              <div className="space-y-3">
                {[
                  "Review absence spikes by class and confirm follow-up actions.",
                  "Audit class assignments for peak evening hours.",
                  "Expand tutoring offers for students below average targets."
                ].map((item) => (
                  <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                    {item}
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>
      ) : null}

      {role === "parent" ? (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              label="Children linked"
              value={data.children?.length || 0}
              hint="Profiles attached to your family account"
              tone="blue"
            />
            <StatCard
              label="Attendance"
              value={`${firstChild?.attendanceRate || 0}%`}
              hint="Real-time visibility from professors"
              tone="emerald"
            />
            <StatCard
              label="Payment status"
              value={firstChild?.paymentStatus || "unpaid"}
              hint="Billing visibility by learner"
              tone="amber"
            />
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-5">
              <SectionCard
                title="Children overview"
                subtitle="Attendance, average score, and account health per child."
              >
                <div className="space-y-4">
                  {(data.children || []).map((child) => (
                    <div
                      key={child._id}
                      className="rounded-[24px] border border-slate-100 bg-gradient-to-r from-slate-50 to-white p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="font-['Space_Grotesk'] text-xl font-semibold text-slate-950">
                            {child.fullName}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">{child.className}</p>
                        </div>

                        <span
                          className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                            child.paymentStatus === "paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {child.paymentStatus}
                        </span>
                      </div>

                      <div className="mt-5 grid gap-3 md:grid-cols-3">
                        <div className="rounded-2xl bg-white p-4">
                          <p className="flex items-center gap-2 text-sm text-slate-500">
                            <BadgeCheck size={15} className="text-cyan-600" />
                            Attendance
                          </p>
                          <p className="mt-2 font-['Space_Grotesk'] text-2xl font-bold text-slate-950">
                            {child.attendanceRate}%
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white p-4">
                          <p className="flex items-center gap-2 text-sm text-slate-500">
                            <GraduationCap size={15} className="text-cyan-600" />
                            Average
                          </p>
                          <p className="mt-2 font-['Space_Grotesk'] text-2xl font-bold text-slate-950">
                            {child.averageScore}/20
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white p-4">
                          <p className="flex items-center gap-2 text-sm text-slate-500">
                            <CreditCard size={15} className="text-cyan-600" />
                            Payment
                          </p>
                          <p className="mt-2 font-['Space_Grotesk'] text-2xl font-bold capitalize text-slate-950">
                            {child.paymentStatus}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <PerformanceChart grades={firstChild?.grades} />
            </div>

            <SectionCard title="Notifications" subtitle="Alerts and communication cues from the school">
              <div className="space-y-4">
                {(data.notifications || []).length === 0 ? (
                  <EmptyState text="No notifications yet." />
                ) : (
                  data.notifications.map((item) => (
                    <div
                      key={item._id}
                      className="rounded-[24px] border border-cyan-100 bg-cyan-50 p-4"
                    >
                      <p className="flex items-center gap-2 font-semibold text-slate-950">
                        <CircleAlert size={16} className="text-cyan-700" />
                        {item.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                    </div>
                  ))
                )}
              </div>
            </SectionCard>
          </div>
        </div>
      ) : null}

      {role === "professor" ? (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              label="Upcoming sessions"
              value={data.sessions?.length || 0}
              hint="Next teaching blocks on your schedule"
              tone="blue"
            />
            <StatCard
              label="Shared materials"
              value={data.courses?.length || 0}
              hint="Courses available for students"
              tone="emerald"
            />
            <StatCard
              label="Recent messages"
              value={data.messages?.length || 0}
              hint="Parents waiting for context or answers"
              tone="amber"
            />
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
            <SectionCard title="Upcoming sessions" subtitle="Your next evening teaching responsibilities">
              <div className="space-y-4">
                {(data.sessions || []).length === 0 ? (
                  <EmptyState text="No sessions planned." />
                ) : (
                  data.sessions.map((session) => (
                    <div key={session._id} className="rounded-[24px] bg-slate-50 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-['Space_Grotesk'] text-xl font-semibold text-slate-950">
                            {session.subject}
                          </p>
                          <p className="text-sm text-slate-500">{session.className}</p>
                        </div>
                        <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700">
                          {session.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </SectionCard>

            <div className="space-y-5">
              <SectionCard title="Course library" subtitle="Recently shared resources">
                <div className="space-y-3">
                  {(data.courses || []).length === 0 ? (
                    <EmptyState text="No course materials uploaded." />
                  ) : (
                    data.courses.map((course) => (
                      <div key={course._id} className="rounded-2xl bg-cyan-50 p-4">
                        <p className="flex items-center gap-2 font-semibold text-slate-950">
                          <BookOpen size={16} className="text-cyan-700" />
                          {course.title}
                        </p>
                        <p className="mt-2 text-sm text-slate-600">{course.subject}</p>
                      </div>
                    ))
                  )}
                </div>
              </SectionCard>

              <SectionCard title="Parent communication" subtitle="Recent conversation activity">
                <div className="space-y-3">
                  {(data.messages || []).length === 0 ? (
                    <EmptyState text="No recent parent messages." />
                  ) : (
                    data.messages.map((message) => (
                      <div key={message._id} className="rounded-2xl bg-slate-50 p-4">
                        <p className="flex items-center gap-2 font-semibold text-slate-950">
                          <MessagesSquare size={16} className="text-cyan-700" />
                          Student conversation
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{message.content}</p>
                      </div>
                    ))
                  )}
                </div>
              </SectionCard>
            </div>
          </div>
        </div>
      ) : null}

      {role === "student" ? (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              label="Attendance"
              value={`${data.student?.attendanceRate || 0}%`}
              hint="Updated from teacher session registers"
              tone="blue"
            />
            <StatCard
              label="Average"
              value={`${data.student?.averageScore || 0}/20`}
              hint="Current academic momentum"
              tone="emerald"
            />
            <StatCard
              label="Course resources"
              value={data.courses?.length || 0}
              hint="PDFs and links available for revision"
              tone="amber"
            />
          </div>

          <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
            <PerformanceChart grades={data.student?.grades} />

            <SectionCard title="Learning focus" subtitle="What matters most this week">
              <div className="space-y-4">
                <div className="rounded-[24px] bg-slate-950 p-5 text-white">
                  <p className="flex items-center gap-2 text-sm text-cyan-200">
                    <CalendarRange size={16} />
                    Weekly objective
                  </p>
                  <p className="mt-3 text-lg font-semibold">
                    Stay regular in attendance and revise the latest uploaded course material.
                  </p>
                </div>

                <div className="space-y-3">
                  {(data.courses || []).length === 0 ? (
                    <EmptyState text="No courses available yet." />
                  ) : (
                    data.courses.map((course) => (
                      <div key={course._id} className="rounded-2xl bg-slate-50 p-4">
                        <p className="font-semibold text-slate-950">{course.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{course.subject}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </SectionCard>
          </div>
        </div>
      ) : null}
    </AppShell>
  );
}
