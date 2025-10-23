import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import Notification from "./components/Notification.jsx";
import Dashboard from "./components/dashboard/Dashboard.jsx";
import OrdersList from "./components/orders/OrdersList.jsx";

function OrdersListPage() {
  return (
    <div className="px-0 pb-6 pt-0">
      <OrdersList />
    </div>
  );
}

function HomePage() {
  return (
    <div
      className="
        grid gap-6 px-6 pb-6
        grid-cols-[1fr_20rem] lg:grid-cols-[1fr_24rem]
      "
    >
      <main>
        <Dashboard />
      </main>
      <div className="self-start p-0 m-0">
        <Notification />
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const showRightRail = location.pathname === "/";

  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar />
      <Navbar hasRightRail={showRightRail} />

      <div className="ml-64">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/orders-list" element={<OrdersListPage />} />
        </Routes>
      </div>
    </div>
  );
}
