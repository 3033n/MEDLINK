import { motion } from "framer-motion";
import { Clock3, MapPin, Users } from "lucide-react";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function WeeklyCalendar({ sessions }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {weekDays.map((day, index) => {
        const items = sessions.filter((session) =>
          new Date(session.startTime).toLocaleDateString("en-US", { weekday: "short" }) === day
        );

        return (
          <motion.div
            key={day}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-lg shadow-slate-100/80"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-slate-900">{day}</h3>
                <p className="text-sm text-slate-400">Academic planning board</p>
              </div>
              <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-medium text-white">
                {items.length} sessions
              </span>
            </div>

            <div className="space-y-3">
              {items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-400">
                  No session planned.
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item._id}
                    className="rounded-[24px] border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">{item.subject}</p>
                        <p className="text-sm text-slate-500">{item.title || item.className}</p>
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-cyan-700">
                        {item.className}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-2 text-sm text-slate-600">
                      <p className="flex items-center gap-2">
                        <Clock3 size={14} className="text-cyan-600" />
                        {new Date(item.startTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit"
                        })}{" "}
                        -{" "}
                        {new Date(item.endTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit"
                        })}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin size={14} className="text-cyan-600" />
                        {item.room || "Room assignment pending"}
                      </p>
                      <p className="flex items-center gap-2">
                        <Users size={14} className="text-cyan-600" />
                        {item.professor?.fullName || "Professor assigned"}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
