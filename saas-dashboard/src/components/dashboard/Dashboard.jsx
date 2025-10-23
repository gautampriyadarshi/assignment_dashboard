import StatCard from "./StatCard.jsx";
import ProjectionsCard from "./ProjectionsCard.jsx";
import RevenueLineCard from "./RevenueLineCard.jsx";
import RevenueMapCard from "./RevenueMapCard.jsx";
import TotalSalesDonutCard from "./TotalSalesDonutCard.jsx";
import TopSellingTable from "./TopSellingTable.jsx";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* ======= Section 1: eCommerce Stats ======= */}
      <section>
        <h2 className="text-[15px] font-semibold text-black/80 py-[25px]">
          eCommerce
        </h2>

        {/* Cards + Chart row */}
        <div className="grid gap-[28px] grid-cols-1 lg:[grid-template-columns:432px_432px]">
          <div className="grid grid-cols-2 gap-[28px] w-[432px] h-[252px]">
            <StatCard
              title="Customers"
              value="3,781"
              delta="+11.01%"
              positive
              variant="blue"
            />
            <StatCard
              title="Orders"
              value="1,219"
              delta="-0.03%"
              positive={false}
            />
            <StatCard title="Revenue" value="$695" delta="+15.03%" positive />
            <StatCard
              title="Growth"
              value="30.1%"
              delta="+6.08%"
              positive
              variant="slate"
            />
          </div>

          {/* Right: Chart */}
          <div className="h-[252px] w-[432px]">
            <ProjectionsCard />
          </div>
        </div>
      </section>

      {/* ======= Section 2: Revenue & Location ======= */}
      <section className="grid gap-[28px] grid-cols-1 xl:[grid-template-columns:662px_202px]">
        {/* Revenue line card */}
        <div className="w-[662px] min-w-[662px] h-[318px]">
          <RevenueLineCard />
        </div>

        {/* Revenue by Location */}
        <div className="w-[202px] min-w-[200px] h-[318px]">
          <RevenueMapCard />
        </div>
      </section>

      {/* ======= Section 3: Products & Total Sales ======= */}
      <section
        className="
    grid grid-cols-1 xl:[grid-template-columns:662px_202px]
    gap-[28px]
  "
      >
        <div className="w-[662px] min-w-[662px]">
          <TopSellingTable />
        </div>

        <div className="w-[202px] min-w-[200px]">
          <TotalSalesDonutCard />
        </div>
      </section>
    </div>
  );
}
