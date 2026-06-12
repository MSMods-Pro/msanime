import { useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaFire, FaSearch, FaList, FaHistory } from "react-icons/fa";
import { MdMovie } from "react-icons/md";
import { motion } from "framer-motion";

const MobileNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { icon: <FaHome size={20} />, label: "Home", path: "/home" },
    { icon: <FaFire size={20} />, label: "Trending", path: "/trending" },
    { icon: <FaSearch size={20} />, label: "Search", path: "/search?q=" },
    { icon: <MdMovie size={20} />, label: "Movies", path: "/animes/movie" },
    { icon: <FaList size={20} />, label: "Browse", path: "/animes/top-airing" },
  ];

  const isActive = (path) => location.pathname === path.split("?")[0];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[200] md:hidden">
      {/* Frosted glass bar */}
      <div className="glass border-t border-violet-500/20 px-2 pt-2 pb-safe-bottom">
        <div className="flex justify-around items-center">
          {tabs.map((tab) => {
            const active = isActive(tab.path);
            return (
              <button
                key={tab.path}
                onClick={() => navigate(tab.path)}
                className="flex flex-col items-center gap-1 min-w-[56px] py-1 relative"
              >
                {active && (
                  <motion.div
                    layoutId="mobileNavActive"
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span
                  className={`transition-all duration-200 ${
                    active
                      ? "text-primary drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                      : "text-gray-400"
                  }`}
                >
                  {tab.icon}
                </span>
                <span
                  className={`text-[10px] font-medium transition-colors ${
                    active ? "text-primary" : "text-gray-500"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default MobileNav;
