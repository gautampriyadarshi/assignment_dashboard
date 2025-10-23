import { useEffect, useState } from "react";
import { IconButton, InputBase, Paper, Tooltip } from "@mui/material";
import {
  StarBorder,
  Search,
  LightMode,
  DarkMode,
  ChatBubbleOutline,
  NotificationsNone,
  CheckBoxOutlineBlank,
} from "@mui/icons-material";

export default function Navbar({ hasRightRail = false }) {
  const rightClass = hasRightRail
    ? "right-[calc(20rem+1.5rem)] lg:right-[calc(24rem+1.5rem)]"
    : "right-0";

  const [query, setQuery] = useState("");

  // dark-mode state
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement; // <html>
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <header
      className={`fixed top-0 left-64 ${rightClass} h-14 bg-white border-b border-gray-200 z-30`}
    >
      <div className="h-full px-4 sm:px-6 flex items-center justify-between">
        {/* left section ... */}
        <div className="flex items-center gap-4">
          <Tooltip title="Select">
            <IconButton size="small">
              <CheckBoxOutlineBlank fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Favorite">
            <IconButton size="small">
              <StarBorder fontSize="small" />
            </IconButton>
          </Tooltip>
          <div className="flex items-center gap-3">
            <span className="text-[14px] leading-[20px] text-black/40">
              Dashboards
            </span>
            <span className="text-xl leading-[20px] text-black/40">/</span>
            <span className="text-[14px] leading-[20px] text-black">
              Default
            </span>
          </div>
        </div>

        {/* right section */}
        <div className="flex items-center gap-2">
          <Paper
            component="form"
            onSubmit={(e) => e.preventDefault()}
            className="hidden md:flex items-center pl-3 pr-2 h-10 rounded-xl shadow-none border border-gray-200 bg-black/10"
          >
            <Search fontSize="small" className="mr-2 opacity-70" />
            <InputBase
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              inputProps={{ "aria-label": "search" }}
              className="text-[15px] leading-none"
              sx={{ width: 220 }}
            />
            <span className="ml-2 text-[12px] px-2 py-1 rounded-md border border-gray-300 text-gray-600">
              ⌘ /
            </span>
          </Paper>

          {/* Dark mode toggle */}
          <Tooltip title={isDark ? "Light mode" : "Dark mode"}>
            <IconButton size="small" onClick={() => setIsDark((v) => !v)}>
              {isDark ? <DarkMode /> : <LightMode />}
            </IconButton>
          </Tooltip>

          <Tooltip title="Messages">
            <IconButton size="small">
              <ChatBubbleOutline />
            </IconButton>
          </Tooltip>
          <Tooltip title="Notifications">
            <IconButton size="small">
              <NotificationsNone />
            </IconButton>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
