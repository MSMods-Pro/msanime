import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Root from "./pages/Root";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MobileNav from "./components/MobileNav";
import useSidebarStore from "./store/sidebarStore";
import ListPage from "./pages/ListPage";
import DetailPage from "./pages/DetailPage";
import ScrollToTop from "./utils/ScrollToTop";
import SearchResult from "./pages/SearchResult";
import WatchPage from "./pages/WatchPage";
import PageNotFound from "./pages/PageNotFound";
import PeopleInfoPage from "./pages/PeopleInfoPage";
import CharacterInfoPage from "./pages/CharacterInfoPage";
import CharactersPage from "./pages/CharactersPage";
import TrendingPage from "./pages/TrendingPage";
import SchedulePage from "./pages/SchedulePage";

const pv = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};
const pt = { type: "tween", ease: "easeOut", duration: 0.3 };

const Wrap = ({ children }) => (
  <motion.div initial="initial" animate="animate" exit="exit" variants={pv} transition={pt}>
    {children}
  </motion.div>
);

const AppContent = () => {
  const isSidebarOpen = useSidebarStore((s) => s.isSidebarOpen);
  const toggleSidebar = useSidebarStore((s) => s.toggleSidebar);
  const location = useLocation();
  const isRoot = location.pathname === "/";

  return (
    <>
      {!isRoot && <Sidebar />}
      <main className={`${isSidebarOpen ? "overflow-hidden" : ""}`}>
        {isSidebarOpen && (
          <div
            onClick={toggleSidebar}
            className="fixed inset-0 z-[90] bg-black/50 backdrop-blur-sm"
          />
        )}
        {!isRoot && <Header />}
        {!isRoot && <MobileNav />}
        <ScrollToTop />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Root />} />
            <Route path="/home" element={<Wrap><Home /></Wrap>} />
            <Route path="/anime/:id" element={<Wrap><DetailPage /></Wrap>} />
            <Route path="/animes/:category/:query?" element={<Wrap><ListPage /></Wrap>} />
            <Route path="/search" element={<Wrap><SearchResult /></Wrap>} />
            <Route path="/watch/:id" element={<Wrap><WatchPage /></Wrap>} />
            <Route path="/trending" element={<Wrap><TrendingPage /></Wrap>} />
            <Route path="/schedule" element={<Wrap><SchedulePage /></Wrap>} />
            <Route path="/characters/:id" element={<Wrap><CharactersPage /></Wrap>} />
            <Route path="/people/:id" element={<Wrap><PeopleInfoPage /></Wrap>} />
            <Route path="/character/:id" element={<Wrap><CharacterInfoPage /></Wrap>} />
            <Route path="*" element={<Wrap><PageNotFound /></Wrap>} />
          </Routes>
        </AnimatePresence>
      </main>
    </>
  );
};

export default AppContent;
