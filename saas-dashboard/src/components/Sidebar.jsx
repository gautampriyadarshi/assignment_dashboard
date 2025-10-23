import { useState } from "react";
import personImg from "../assets/person.png";
import {
  Dashboard,
  ShoppingCart,
  Folder,
  LibraryBooks,
  Person,
  Apartment,
  Article,
  Group,
  ChevronRight,
} from "@mui/icons-material";

const Sidebar = () => {
  const [openMenus, setOpenMenus] = useState({
    userProfile: false,
    eCommerce: false,
    projects: false,
    onlineCourses: false,
  });

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center space-x-3 px-6 py-5 border-b border-gray-200">
        <img src={personImg} alt="Logo" className="rounded-full w-10 h-10" />
        <span className="text-xl font-regular text-black">ByeWind</span>
      </div>

      {/* Menu Content */}
      <nav className="flex-1 px-4 py-4 overflow-y-auto">
        {/* Favorites Section */}
        <div>
          <div className="flex items-center gap-6 mb-2">
            <p className="text-xl font-regular leading-[20px] text-black/40">
              Favorites
            </p>
            <p className="text-xl font-regular leading-[20px] text-black/20">
              Recently
            </p>
          </div>

          <ul className="space-y-2">
            <li className="flex items-center pl-3 py-1 hover:bg-gray-100 rounded-md cursor-pointer">
              <span className="w-2 h-2 bg-black/20 rounded-full mr-3"></span>
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Overview
              </span>
            </li>

            <li className="flex items-center pl-3 py-1 hover:bg-gray-100 rounded-md cursor-pointer">
              <span className="w-2 h-2 bg-black/20 rounded-full mr-3"></span>
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Projects
              </span>
            </li>
          </ul>
        </div>

        {/* Dashboards Section */}

        <div className="mt-6">
          <p className="text-xl font-regular leading-[20px] text-black/40 mb-2">
            Dashboards
          </p>
          <ul className="space-y-2">
            <li className="flex items-center space-x-2 text-gray-700 text-sm pl-3 py-1 hover:bg-gray-100 rounded-md cursor-pointer">
              <Dashboard fontSize="small" />
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Default
              </span>
            </li>
            <li className="flex items-center space-x-2 text-gray-700 text-sm pl-3 py-1 hover:bg-gray-100 rounded-md cursor-pointer">
              <ChevronRight
                className={`transform transition-transform duration-200 ${
                  openMenus.eCommerce ? "rotate-90" : ""
                }`}
              />
              <ShoppingCart fontSize="small" />
              <span className="text-xl font-regular leading-[20px] text-black/80">
                eCommerce
              </span>
            </li>
            <li className="flex items-center space-x-2 text-gray-700 text-sm pl-3 py-1 hover:bg-gray-100 rounded-md cursor-pointer">
              <ChevronRight
                className={` ${openMenus.projects ? "rotate-90" : ""}`}
              />
              <Folder fontSize="small" />
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Projects
              </span>
            </li>
            <li className="flex items-center space-x-2 text-gray-700 text-sm pl-3 py-1 hover:bg-gray-100 rounded-md cursor-pointer">
              <ChevronRight
                className={` ${openMenus.onlineCourses ? "" : ""}`}
              />
              <LibraryBooks fontSize="small" />
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Online Courses
              </span>
            </li>
          </ul>
        </div>

        {/* Pages Section */}
        <div className="mt-6">
          <p className="text-xl font-regular leading-[20px] text-black/40 mb-2">
            Pages
          </p>

          {/* User Profile (Expandable) */}
          <div>
            <div
              className="flex justify-between items-center text-gray-700 text-sm pl-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
              onClick={() => toggleMenu("userProfile")}
            >
              <div className="flex items-center space-x-2">
                <Person fontSize="small" />
                <span className="text-xl font-regular leading-[20px] text-black/80">
                  User Profile
                </span>
              </div>
              <ChevronRight
                className={`transform transition-transform duration-200 ${
                  openMenus.userProfile ? "rotate-90" : ""
                }`}
              />
            </div>

            {/* Dropdown content */}
            {openMenus.userProfile && (
              <ul className="ml-8 mt-1 space-y-1">
                {[
                  "Overview",
                  "Projects",
                  "Campaigns",
                  "Documents",
                  "Followers",
                ].map((item) => (
                  <li
                    key={item}
                    className="px-2 py-1 cursor-pointer text-xl font-regular leading-[20px] text-black/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Other Pages */}
          <ul className="space-y-1 mt-2">
            <li className="flex items-center space-x-2 text-gray-700 text-sm pl-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
              <Apartment fontSize="small" />
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Account
              </span>
            </li>
            <li className="flex items-center space-x-2 text-gray-700 text-sm pl-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
              <Group fontSize="small" />
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Corporate
              </span>
            </li>
            <li className="flex items-center space-x-2 text-gray-700 text-sm pl-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
              <Article fontSize="small" />
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Blog
              </span>
            </li>
            <li className="flex items-center space-x-2 text-gray-700 text-sm pl-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
              <Article fontSize="small" />
              <span className="text-xl font-regular leading-[20px] text-black/80">
                Social
              </span>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
