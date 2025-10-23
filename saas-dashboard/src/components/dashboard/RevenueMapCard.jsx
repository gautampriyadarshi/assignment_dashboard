import { Typography, LinearProgress } from "@mui/material";
import worldMap from "../../assets/revenue-map.png";

const City = ({ name, value, pct }) => (
  <div className="py-[7px]">
    <div className="flex items-baseline justify-between">
      <Typography
        sx={{
          fontSize: 14,
          lineHeight: "20px",
          fontWeight: 500,
          color: "rgba(0,0,0,0.85)",
        }}
      >
        {name}
      </Typography>
      <Typography
        sx={{
          fontSize: 14,
          lineHeight: "20px",
          fontWeight: 500,
          color: "rgba(0,0,0,0.85)",
        }}
      >
        {value}
      </Typography>
    </div>

    <LinearProgress
      variant="determinate"
      value={pct}
      sx={{
        mt: 1,
        height: 4,
        borderRadius: 999,
        bgcolor: "rgba(152,195,232,0.25)",
        "& .MuiLinearProgress-bar": {
          bgcolor: "#98C3E8",
          borderRadius: 999,
        },
      }}
    />
  </div>
);

export default function RevenueMapCard() {
  return (
    <div
      className="
        w-[202px] min-w-[200px] max-w-[202px] h-[318px]
        rounded-xl border border-gray-200 bg-[#F6F8FB]
        p-6 shadow-sm box-border overflow-hidden
      "
    >
      <Typography
        sx={{ fontWeight: 600, fontSize: 14, color: "rgba(0,0,0,0.9)" }}
        className="mb-3"
      >
        Revenue by Location
      </Typography>

      <div
        className="
    w-[154px] h-[82px]
    rounded-lg overflow-hidden
    bg-[#EAF2FA]
    mb-0 flex items-center justify-center
  "
      >
        <img
          src={worldMap}
          alt="World map with revenue markers"
          className="w-full h-full object-cover"
          draggable="false"
        />
      </div>

      <City name="New York" value="72K" pct={90} />
      <City name="San Francisco" value="39K" pct={50} />
      <City name="Sydney" value="25K" pct={32} />
      <City name="Singapore" value="61K" pct={78} />
    </div>
  );
}
