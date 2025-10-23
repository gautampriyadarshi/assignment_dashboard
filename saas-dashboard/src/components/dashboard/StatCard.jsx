import { TrendingUp, TrendingDown } from "@mui/icons-material";

export default function StatCard({
  title,
  value,
  delta,
  positive = true,
  variant = "white",
}) {
  const bg =
    variant === "blue"
      ? "bg-[#E3F5FF]"
      : variant === "slate"
      ? "bg-[#E5ECF6]"
      : "bg-[#F7F9FB]";

  return (
    <div
      className={`w-[202px] h-[112px] min-w-[200px] rounded-xl ${bg} flex flex-col justify-between p-6 shadow-sm border border-gray-200`}
    >
      {/* top: title */}
      <p className="text-[14px] font-medium text-black/80">{title}</p>

      {/* bottom: value + delta */}
      <div className="flex items-end justify-between gap-2">
        <p className="text-[24px] font-semibold text-black/90 leading-none">
          {value}
        </p>

        <div className="flex items-center gap-1 text-[13px] text-black/70">
          <span>{delta}</span>
          {positive ? (
            <TrendingUp sx={{ fontSize: 16 }} />
          ) : (
            <TrendingDown sx={{ fontSize: 16 }} />
          )}
        </div>
      </div>
    </div>
  );
}
