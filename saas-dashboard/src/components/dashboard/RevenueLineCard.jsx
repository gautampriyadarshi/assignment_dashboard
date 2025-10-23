import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
} from "recharts";

// raw points (in millions)
const raw = [
  { m: "Jan", cw: 12, pw: 6 },
  { m: "Feb", cw: 8, pw: 15 },
  { m: "Mar", cw: 7, pw: 13 },
  { m: "Apr", cw: 12, pw: 11 }, // crosses here (cw >= pw)
  { m: "May", cw: 16, pw: 10 },
  { m: "Jun", cw: 20, pw: 23 },
];

// find first index where cw >= pw
const crossIndex = raw.findIndex((d) => d.cw >= d.pw);

const data = raw.map((d, i) => ({
  ...d,
  cwSolid: i <= crossIndex ? d.cw : null,
  cwDotted: i >= crossIndex ? d.cw : null,
}));

const yFmt = (v) => `${v}M`;

export default function RevenueLineCard() {
  return (
    <div
      className="
        w-[662px] min-w-[662px] h-[318px]
        rounded-xl border border-gray-200 bg-[#F6F8FB]
        p-6 shadow-sm
      "
    >
      <div className="flex items-center gap-5 mb-2">
        <h3 className="text-[14px] font-semibold text-black/90">Revenue</h3>
        <span className="text-black/20">│</span>
        <div className="flex items-center gap-6 text-[12px]">
          <span className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-black/90" />
            <span className="text-black/70">Current Week</span>
            <b className="text-black/90">$58,211</b>
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#98C3E8]" />
            <span className="text-black/70">Previous Week</span>
            <b className="text-black/90">$68,768</b>
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[calc(318px-24px-24px-28px)]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 6, right: 8, left: -4, bottom: 0 }}
          >
            {/* soft area under previous week */}
            <defs>
              <linearGradient id="pwFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#98C3E8" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#98C3E8" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} stroke="#E5E7EB" />
            <XAxis
              dataKey="m"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 14, fill: "#6B7280" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[0, 30]}
              ticks={[0, 10, 20, 30]}
              tick={{ fontSize: 14, fill: "#6B7280" }}
              tickFormatter={yFmt}
            />
            <Tooltip cursor={{ stroke: "#111827", strokeOpacity: 0.08 }} />

            {/* Previous week (line + soft area) */}
            <Area
              type="monotone"
              dataKey="pw"
              stroke="none"
              fill="url(#pwFill)"
            />
            <Line
              type="monotone"
              dataKey="pw"
              dot={false}
              stroke="#98C3E8"
              strokeWidth={3}
            />

            {/* Current week: solid until the crossing */}
            <Line
              type="monotone"
              dataKey="cwSolid"
              dot={false}
              stroke="#111827"
              strokeWidth={3}
            />

            {/* Current week: dotted after the crossing */}
            <Line
              type="monotone"
              dataKey="cwDotted"
              dot={false}
              stroke="#111827"
              strokeWidth={3}
              strokeDasharray="6 6"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
