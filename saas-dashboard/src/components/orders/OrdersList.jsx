import { Avatar, Tooltip } from "@mui/material";
import {
  Add,
  Tune,
  SwapVert,
  Search,
  MoreHoriz,
  CalendarMonth,
} from "@mui/icons-material";

const GRID_TEMPLATE =
  "grid-cols-[24px_94px_202px_202px_254px_179px_179px_28px]";

const Dot = ({ c }) => (
  <span
    className="inline-block w-2 h-2 rounded-full"
    style={{ backgroundColor: c }}
  />
);

const StatusChip = ({ label, color }) => (
  <span className="inline-flex items-center gap-2 text-[13px] text-black/70">
    <Dot c={color} />
    {label}
  </span>
);

const Row = ({
  checked,
  id,
  user,
  avatar,
  project,
  address,
  date,
  statusLabel,
  statusColor,
  dim,
}) => (
  <div
    className={[
      "items-center h-[44px] px-3 grid",
      GRID_TEMPLATE,
      dim ? "bg-black/[0.02]" : "",
    ].join(" ")}
  >
    <div className="flex items-center">
      <span
        className={`inline-block w-3.5 h-3.5 rounded-[4px] border ${
          checked ? "bg-black border-black" : "border-gray-300 bg-white"
        }`}
      />
    </div>
    <div className="text-[13px] text-black/70 truncate">{id}</div>
    <div className="flex items-center gap-2 min-w-0">
      <Avatar src={avatar} sx={{ width: 22, height: 22 }} />
      <span className="text-[13px] text-black/80 truncate">{user}</span>
    </div>
    <div className="text-[13px] text-black/80 truncate">{project}</div>
    <div className="text-[13px] text-black/60 truncate">{address}</div>
    <div className="flex items-center gap-2 text-[13px] text-black/70">
      <CalendarMonth sx={{ fontSize: 16, opacity: 0.6 }} />
      {date}
    </div>
    <div className="text-right">
      <StatusChip label={statusLabel} color={statusColor} />
    </div>
    <div className="flex items-center justify-end">
      <Tooltip title="More">
        <MoreHoriz sx={{ fontSize: 18, color: "rgba(0,0,0,0.45)" }} />
      </Tooltip>
    </div>
  </div>
);

export default function OrdersList() {
  return (
    <div className="w-full min-h-screen bg-white pt-14">
      <div className="mx-auto w-[1172px] min-w-[1172px] overflow-hidden">
        {/* Title */}
        <h1 className="text-[14px] text-black mt-[15px] mb-[15px]">
          Order List
        </h1>

        {/* Table area */}
        <div className="w-[1172px] h-[536px] flex flex-col gap-3 overflow-hidden">
          <div className="w-full h-[44px] rounded-lg bg-[#F9FAFB] px-2 py-2 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 pl-1">
              <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100">
                <Add sx={{ fontSize: 18, color: "rgba(0,0,0,0.75)" }} />
              </button>
              <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100">
                <Tune sx={{ fontSize: 16, color: "rgba(0,0,0,0.75)" }} />
              </button>
              <button className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-gray-100">
                <SwapVert sx={{ fontSize: 18, color: "rgba(0,0,0,0.75)" }} />
              </button>
            </div>
            <div className="flex items-center h-7 w-[240px] rounded-lg bg-white border border-gray-200 px-2 mr-1">
              <Search sx={{ fontSize: 16, color: "rgba(0,0,0,0.35)" }} />
              <input
                className="ml-2 flex-1 bg-transparent outline-none text-[13px] text-black/70 placeholder:text-black/30"
                placeholder="Search"
              />
            </div>
          </div>

          {/* Header */}
          <div className="border-t border-gray-200" />
          <div
            className={[
              "grid items-center h-[40px] px-3 text-[12px] text-black/40",
              GRID_TEMPLATE,
            ].join(" ")}
          >
            <div />
            <div>Order ID</div>
            <div>User</div>
            <div>Project</div>
            <div>Address</div>
            <div>Date</div>
            <div className="text-right">Status</div>
            <div />
          </div>
          <div className="border-t border-gray-200" />

          {/* Body */}
          <div className="flex flex-col h-[440px] justify-between overflow-hidden">
            <div className="flex flex-col">
              <Row
                id="#CM9801"
                user="Natali Craig"
                avatar="https://i.pravatar.cc/100?img=32"
                project="Landing Page"
                address="Meadow Lane Oakland"
                date="Just now"
                statusLabel="In Progress"
                statusColor="#6C8CF5"
              />
              <Row
                id="#CM9802"
                user="Kate Morrison"
                avatar="https://i.pravatar.cc/100?img=23"
                project="CRM Admin pages"
                address="Larry San Francisco"
                date="A minute ago"
                statusLabel="Complete"
                statusColor="#2ECC71"
              />
              <Row
                id="#CM9803"
                user="Drew Cano"
                avatar="https://i.pravatar.cc/100?img=12"
                project="Client Project"
                address="Bagwell Avenue Ocala"
                date="1 hour ago"
                statusLabel="Pending"
                statusColor="#45B7D1"
              />
              <Row
                checked
                id="#CM9804"
                user="Orlando Diggs"
                avatar="https://i.pravatar.cc/100?img=15"
                project="Admin Dashboard"
                address="Washburn Baton Rouge"
                date="Yesterday"
                statusLabel="Approved"
                statusColor="#FFC857"
              />
              <Row
                id="#CM9805"
                user="Andi Lane"
                avatar="https://i.pravatar.cc/100?img=20"
                project="App Landing Page"
                address="Nest Lane Olivette"
                date="Feb 2, 2023"
                statusLabel="Rejected"
                statusColor="#9AA0A6"
                dim
              />
              <Row
                id="#CM9801"
                user="Natali Craig"
                avatar="https://i.pravatar.cc/100?img=32"
                project="Landing Page"
                address="Meadow Lane Oakland"
                date="Just now"
                statusLabel="In Progress"
                statusColor="#6C8CF5"
              />
              <Row
                id="#CM9802"
                user="Kate Morrison"
                avatar="https://i.pravatar.cc/100?img=23"
                project="CRM Admin pages"
                address="Larry San Francisco"
                date="A minute ago"
                statusLabel="Complete"
                statusColor="#2ECC71"
              />
              <Row
                id="#CM9803"
                user="Drew Cano"
                avatar="https://i.pravatar.cc/100?img=12"
                project="Client Project"
                address="Bagwell Avenue Ocala"
                date="1 hour ago"
                statusLabel="Pending"
                statusColor="#45B7D1"
              />
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-end gap-2 pt-3">
              <button className="w-7 h-7 rounded-md text-black/60 hover:bg-gray-50">
                ‹
              </button>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  className={`w-7 h-7 rounded-md text-[12px] ${
                    n === 1 ? "bg-black/5 text-black" : "text-black"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button className="w-7 h-7 rounded-md text-black/60 hover:bg-gray-50">
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
