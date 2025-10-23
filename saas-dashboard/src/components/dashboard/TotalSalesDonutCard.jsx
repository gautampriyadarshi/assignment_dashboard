import { Typography } from "@mui/material";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Direct", value: 300.56, color: "#111827" }, // black
  { name: "Affiliate", value: 135.18, color: "#B7E4B9" }, // mint
  { name: "Sponsored", value: 154.02, color: "#9BB4FF" }, // soft violet-blue
  { name: "E-mail", value: 48.96, color: "#9ED6F5" }, // light blue
];

const total = data.reduce((s, d) => s + d.value, 0);
const directPct = Math.round((data[0].value / total) * 1000) / 10; // 38.6%

const Dot = ({ c }) => (
  <span
    className="inline-block w-2.5 h-2.5 rounded-full"
    style={{ backgroundColor: c }}
  />
);

export default function TotalSalesDonutCard() {
  return (
    <div
      className="
        w-[202px] min-w-[200px] max-w-[272px] h-[344px]
        rounded-xl border border-gray-200 bg-[#F6F8FB]
        p-6 shadow-sm box-border overflow-hidden
      "
    >
      <Typography
        sx={{ fontWeight: 600, fontSize: 18, color: "rgba(0,0,0,0.9)" }}
        className="mb-3"
      >
        Total Sales
      </Typography>

      {/* Donut */}
      <div className="relative w-full h-[150px] mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={48}
              outerRadius={68}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Percentage badge */}
        <div className="absolute left-1/4 top-1/2 -translate-y-1/2 -translate-x-1/2">
          <div className="px-2.5 py-1 rounded-lg bg-[#2F2F2F] text-white text-[13px]">
            {directPct}%
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-4 text-[12px]">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dot c={d.color} />
              <span className="text-black/80">{d.name}</span>
            </div>
            <span className="text-black/80">${d.value.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
