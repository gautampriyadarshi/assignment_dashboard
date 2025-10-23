import {
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

// Values in millions
const data = [
  { name: "Jan", actual: 17, proj: 3 },
  { name: "Feb", actual: 20, proj: 5 },
  { name: "Mar", actual: 15, proj: 6 },
  { name: "Apr", actual: 21, proj: 6 },
  { name: "May", actual: 13, proj: 4 },
  { name: "Jun", actual: 20, proj: 5 },
];

const yFmt = (v) => `${v}M`;

export default function ProjectionsCard() {
  return (
    <div
      className="
        w-[432px] min-w-[400px] h-[252px]
        rounded-xl border border-gray-200 bg-[#F6F8FB]
        p-6 shadow-sm
      "
    >
      <p className="text-[16px] font-semibold text-black/80 mb-3">
        Projections vs Actuals
      </p>

      <div className="h-[calc(252px-24px-24px-24px)]">
        {/* = total height - top padding - bottom padding - header (approx 24px) */}
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap={24} barSize={25}>
            <CartesianGrid vertical={false} stroke="#E5E7EB" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 13, fill: "#6B7280" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[0, 30]}
              ticks={[0, 10, 20, 30]}
              tick={{ fontSize: 13, fill: "#6B7280" }}
              tickFormatter={yFmt}
            />
            <Tooltip
              formatter={(v) => [`${v}M`, "Value"]}
              cursor={{ fill: "rgba(0,0,0,0.04)" }}
            />

            <Bar dataKey="actual" stackId="t" fill="#A8C5DA" />

            <Bar
              dataKey="proj"
              stackId="t"
              radius={[6, 6, 0, 0]}
              fill="#D4E2EE"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
