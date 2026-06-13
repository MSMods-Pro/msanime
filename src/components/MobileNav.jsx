import { useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaFire, FaFilm, FaList } from "react-icons/fa";
import { MdSchedule } from "react-icons/md";
import { motion } from "framer-motion";

const tabs = [
  { icon: <FaHome size={19} />,   label: "Home",     path: "/home" },
  { icon: <FaFire size={19} />,   label: "Trending", path: "/trending" },
  { icon: <FaFilm size={19} />,   label: "Movies",   path: "/animes/movie" },
  { icon: <MdSchedule size={20}/>,label: "Schedule", path: "/schedule" },
  { icon: <FaList size={18} />,   label: "Browse",   path: "/animes/top-airing" },
];

const MobileNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[200] md:hidden">
      <div className="glass border-t border-violet-500/20 px-1 pt-2 pb-safe-bottom">
        <div className="flex justify-around items-center">
          {tabs.map((tab) => {
            const active = location.pathname === tab.path;
            return (
              <button key={tab.path} onClick={() => navigate(tab.path)}
                className="flex flex-col items-center gap-1 min-w-[56px] py-1 relative">
                {active && (
                  <motion.div layoutId="mnavActive"
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`transition-all duration-200 ${active ? "text-primary drop-shadow-[0_0_6px_rgba(168,85,247,0.8)]" : "text-gray-400"}`}>
                  {tab.icon}
                </span>
                <span className={`text-[10px] font-medium transition-colors ${active ? "text-primary" : "text-gray-500"}`}>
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
