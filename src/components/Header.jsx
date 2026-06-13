import { useRef, useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { FaXmark, FaBars } from "react-icons/fa6";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import Logo from "./Logo";
import useSidebarStore from "../store/sidebarStore";
import { API_BASE } from "../services/api";

const Header = () => {
  const toggleSidebar = useSidebarStore((s) => s.toggleSidebar);
  const [showSearch, setShowSearch] = useState(false);
  const [value, setValue]           = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching]   = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { resetSearch(); }, [location.pathname]);

  const changeInput = async (e) => {
    const val = e.target.value;
    setValue(val);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (val.length < 2) { setSuggestions([]); return; }
    timeoutRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const { data } = await axios.get(
          `${API_BASE}/suggestions?query=${encodeURIComponent(val)}`,
          { timeout: 6000 }
        );
        // suggestions can be { success, data: [...] } or array directly
        const list = data?.data || (Array.isArray(data) ? data : []);
        setSuggestions(list.slice(0, 6));
      } catch {
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 400);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!value.trim()) return;
    navigate(`/search?q=${encodeURIComponent(value.trim())}`);
    resetSearch();
  };

  const goToAnime = (id) => {
    navigate(`/anime/${id}`);
    resetSearch();
  };

  const resetSearch = () => {
    setValue("");
    setSuggestions([]);
    setShowSearch(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const navLinks = [
    { label: "Home", path: "/home" },
    { label: "Movies", path: "/animes/movie" },
    { label: "TV Series", path: "/animes/tv" },
    { label: "Trending", path: "/trending" },
    { label: "Schedule", path: "/schedule" },
    { label: "Popular", path: "/animes/most-popular" },
  ];

  return (
    <div className="relative z-[100]">
      <div className={`fixed w-full transition-all duration-300 ${
        scrolled ? "py-2 glass shadow-xl border-b border-violet-500/20" : "py-3 glass border-b border-violet-500/10"
      }`}>
        <div className="flex gap-2 px-4 md:px-8 justify-between items-center">
          {/* Left */}
          <div className="flex gap-3 items-center">
            <button className="cursor-pointer hover:text-primary transition-colors p-1" onClick={toggleSidebar}>
              <FaBars size={22} />
            </button>
            <Logo />
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex gap-5 items-center">
            {navLinks.map((item) => (
              <button key={item.path} onClick={() => navigate(item.path)}
                className={`text-sm font-medium transition-all relative group ${
                  location.pathname === item.path ? "text-primary" : "text-gray-300 hover:text-white"
                }`}>
                {item.label}
                <span className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full transition-all ${
                  location.pathname === item.path ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                }`} />
              </button>
            ))}
          </nav>

          {/* Search icon */}
          <button className="p-2 text-gray-300 hover:text-primary transition-colors"
            onClick={() => setShowSearch(v => !v)}>
            {showSearch ? <FaXmark size={20} /> : <FaSearch size={18} />}
          </button>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {showSearch && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="px-4 md:px-8 overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="relative mt-3 flex items-center">
                <input
                  autoFocus
                  value={value}
                  onChange={changeInput}
                  placeholder="Search anime..."
                  className="w-full glass px-4 py-3 pr-24 text-sm rounded-2xl border border-violet-500/20 focus:border-primary/50 transition-all outline-none placeholder:text-gray-500"
                />
                <div className="absolute right-3 flex items-center gap-2">
                  {value && (
                    <button type="button" onClick={() => { setValue(""); setSuggestions([]); }}
                      className="text-gray-400 hover:text-white transition-colors">
                      <FaXmark size={13} />
                    </button>
                  )}
                  <button type="submit"
                    className="bg-primary/20 hover:bg-primary/40 border border-primary/30 text-primary px-3 py-1.5 rounded-xl text-xs font-semibold transition-all">
                    Search
                  </button>
                </div>
              </form>

              {/* Suggestions dropdown */}
              <AnimatePresence>
                {(suggestions.length > 0 || (searching && value.length > 1)) && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="glass rounded-2xl border border-violet-500/20 mt-1.5 overflow-hidden mb-3"
                  >
                    {searching ? (
                      <div className="py-4 text-center text-gray-400 text-xs">Searching...</div>
                    ) : (
                      suggestions.map((item) => {
                        const title = item?.title?.english || item?.title?.romaji || item?.title || item?.name;
                        const img   = item?.image || item?.poster || item?.cover;
                        return (
                          <div key={item.id} onClick={() => goToAnime(item.id)}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-violet-500/10 cursor-pointer transition-all border-b border-violet-500/10 last:border-b-0">
                            {img && (
                              <img src={img} alt={title}
                                className="w-9 h-12 object-cover rounded-lg flex-shrink-0"
                                onError={(e) => { e.target.style.display = "none"; }}
                              />
                            )}
                            <div className="min-w-0">
                              <p className="font-medium text-sm line-clamp-1">{title}</p>
                              <p className="text-xs text-gray-400 mt-0.5">
                                {item.type} {item.status ? `· ${item.status}` : ""}
                              </p>
                            </div>
                          </div>
                        );
                      })
                    )}
                    {suggestions.length > 0 && (
                      <button onClick={handleSubmit}
                        className="w-full py-2 text-xs font-semibold text-center bg-gradient-to-r from-violet-600/30 to-cyan-600/30 hover:from-violet-600/50 hover:to-cyan-600/50 transition-all">
                        See all results for "{value}" →
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Header;
