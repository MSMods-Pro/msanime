import useSidebarStore from "../store/sidebarStore";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { FaXmark, FaHouse, FaFire, FaStar, FaFilm, FaCirclePlay, FaList, FaAngleRight } from "react-icons/fa6";
import { MdSchedule } from "react-icons/md";
import Logo from "./Logo";

const Sidebar = () => {
  const isSidebarOpen = useSidebarStore((state) => state.isSidebarOpen);
  const sidebarHandler = useSidebarStore((state) => state.toggleSidebar);
  const location = useLocation();

  useEffect(() => {
    if (isSidebarOpen) sidebarHandler();
  }, [location.key]);

  const groups = [
    {
      label: "Discover",
      items: [
        { name: "Home", link: "/home", icon: <FaHouse /> },
        { name: "Trending", link: "/trending", icon: <FaFire /> },
        { name: "Schedule", link: "/schedule", icon: <MdSchedule /> },
      ],
    },
    {
      label: "Browse",
      items: [
        { name: "Most Popular", link: "/animes/most-popular", icon: <FaStar /> },
        { name: "Top Airing", link: "/animes/top-airing", icon: <FaCirclePlay /> },
        { name: "Most Favorite", link: "/animes/most-favorite", icon: <FaStar /> },
        { name: "Latest Completed", link: "/animes/completed", icon: <FaList /> },
        { name: "Top Upcoming", link: "/animes/top-upcoming", icon: <FaAngleRight /> },
        { name: "Recently Updated", link: "/animes/recently-updated", icon: <FaAngleRight /> },
      ],
    },
    {
      label: "Categories",
      items: [
        { name: "Movies", link: "/animes/movie", icon: <FaFilm /> },
        { name: "TV Series", link: "/animes/tv", icon: <FaCirclePlay /> },
        { name: "OVA", link: "/animes/ova", icon: <FaFilm /> },
        { name: "ONA", link: "/animes/ona", icon: <FaFilm /> },
        { name: "Special", link: "/animes/special", icon: <FaFilm /> },
        { name: "Subbed", link: "/animes/subbed-anime", icon: <FaCirclePlay /> },
        { name: "Dubbed", link: "/animes/dubbed-anime", icon: <FaCirclePlay /> },
      ],
    },
  ];

  return (
    <>
      {/* Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[99]"
          onClick={sidebarHandler}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`sidebar fixed top-0 left-0 h-full z-[100] w-72 md:w-80 transition-transform duration-300 ease-in-out overflow-y-auto
          bg-[#0d0d1a]/95 border-r border-violet-500/15 backdrop-blur-xl
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-violet-500/10">
          <Logo />
          <button
            onClick={sidebarHandler}
            className="p-2 rounded-xl hover:bg-violet-500/10 text-gray-400 hover:text-white transition-all"
          >
            <FaXmark size={18} />
          </button>
        </div>

        {/* Nav Groups */}
        <div className="px-3 py-4 space-y-6">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
                {group.label}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = location.pathname === item.link;
                  return (
                    <li key={item.link}>
                      <Link
                        to={item.link}
                        onClick={sidebarHandler}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium
                          ${active
                            ? "bg-primary/15 text-primary"
                            : "text-gray-400 hover:bg-violet-500/8 hover:text-gray-200"
                          }`}
                      >
                        <span className={active ? "text-primary" : "text-gray-500"}>
                          {item.icon}
                        </span>
                        {item.name}
                        {active && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-violet-500/10 mt-4">
          <p className="text-xs text-gray-600 text-center">
            © 2025 MSAnime · Free Anime Streaming
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
