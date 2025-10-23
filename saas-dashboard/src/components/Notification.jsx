import { Avatar } from "@mui/material";
import { BugReport, PersonAddAlt, RssFeed } from "@mui/icons-material";

const Row = ({ icon, title, time, avatar, titleClass, timeClass }) => {
  const titleCls = titleClass ?? "text-[18px] leading-5 text-black/80 truncate";
  const timeCls = timeClass ?? "text-sm text-black/40 mt-1";

  return (
    <div className="flex items-start gap-3">
      <div className="shrink-0">
        {avatar ? (
          <Avatar src={avatar} sx={{ width: 36, height: 36 }} />
        ) : (
          <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
      <div className="min-w-0">
        <p className={titleCls}>{title}</p>
        <p className={timeCls}>{time}</p>
      </div>
    </div>
  );
};

export default function Notification() {
  return (
    // Width will be provided by the parent grid;
    <aside className="w-full box-border bg-white border-l border-gray-200">
      <div className="px-6 py-6 space-y-8">
        {/* Notifications */}
        <section>
          <h3 className="font-bold text-black/80 mb-5 text-[14px]">
            Notifications
          </h3>
          <div className="space-y-6">
            <Row
              icon={<BugReport fontSize="small" />}
              title="You have a bug that needs..."
              time="Just now"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
            <Row
              icon={<PersonAddAlt fontSize="small" />}
              title="New user registered"
              time="59 minutes ago"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
            <Row
              icon={<BugReport fontSize="small" />}
              title="You have a bug that needs..."
              time="12 hours ago"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
            <Row
              icon={<RssFeed fontSize="small" />}
              title="Andi Lane subscribed to you"
              time="Today, 11:59 AM"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
          </div>
        </section>

        {/* Activities */}
        <section>
          <h3 className="text-[14px] font-medium text-black/80 mb-5">
            Activities
          </h3>
          <div className="space-y-7">
            <Row
              avatar="https://i.pravatar.cc/100?img=1"
              title="You have a bug that needs..."
              time="Just now"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
            <Row
              avatar="https://i.pravatar.cc/100?img=11"
              title="Released a new version"
              time="59 minutes ago"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
            <Row
              avatar="https://i.pravatar.cc/100?img=5"
              title="Submitted a bug"
              time="12 hours ago"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
            <Row
              avatar="https://i.pravatar.cc/100?img=15"
              title="Modified A data in Page X"
              time="Today, 11:59 AM"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
            <Row
              avatar="https://i.pravatar.cc/100?img=8"
              title="Deleted a page in Project X"
              time="Feb 2, 2023"
              titleClass="text-[14px] text-black/80 truncate"
              timeClass="text-[12px] text-black/50 mt-1"
            />
          </div>
        </section>

        {/* Contacts */}
        <section className="pb-10">
          <h3 className="text-[14px] font-medium text-black/80 mb-5">
            Contacts
          </h3>
          <ul className="space-y-4">
            {[
              ["https://i.pravatar.cc/100?img=32", "Natali Craig"],
              ["https://i.pravatar.cc/100?img=12", "Drew Cano"],
              ["https://i.pravatar.cc/100?img=19", "Orlando Diggs"],
              ["https://i.pravatar.cc/100?img=20", "Andi Lane"],
              ["https://i.pravatar.cc/100?img=23", "Kate Morrison"],
              ["https://i.pravatar.cc/100?img=25", "Koray Okumus"],
            ].map(([src, name]) => (
              <li key={name} className="flex items-center gap-3 ">
                <Avatar src={src} sx={{ width: 32, height: 32 }} />
                <span className="text-[14px] leading-5 text-black/80">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  );
}
