import { motion } from "framer-motion";

export default function StatCard({ label, value, hint, tone = "blue" }) {
  const toneClasses = {
    blue: "from-cyan-50 via-white to-blue-50 border-cyan-100 text-cyan-700",
    emerald: "from-emerald-50 via-white to-teal-50 border-emerald-100 text-emerald-700",
    amber: "from-amber-50 via-white to-orange-50 border-amber-100 text-amber-700",
    slate: "from-slate-100 via-white to-slate-50 border-slate-200 text-slate-700"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-[28px] border bg-gradient-to-br p-5 ${toneClasses[tone] || toneClasses.blue}`}
    >
      <p className="text-sm text-slate-500">{label}</p>
      <h3 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold text-slate-950">{value}</h3>
      <p className="mt-3 text-sm">{hint}</p>
    </motion.div>
  );
}
