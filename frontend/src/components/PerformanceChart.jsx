import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function PerformanceChart({ grades = [] }) {
  const chartData = grades.map((grade, index) => ({
    name: `${grade.subject} ${index + 1}`,
    score: grade.score
  }));

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5">
      <div className="mb-5">
        <p className="text-sm text-slate-500">Grades evolution</p>
        <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-slate-900">
          Student progress
        </h3>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 20]} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
