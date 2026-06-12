import { useRef, useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { FaXmark, FaBars } from "react-icons/fa6";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import Logo from "./Logo";
import useSidebarStore from "../store/sidebarStore";
import config from "../config/config";

const Header = () => {
  const sidebarHandler = useSidebarStore((state) => state.toggleSidebar);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [value, setValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close search on route change
  useEffect(() => {
    resetSearch();
  }, [location.pathname]);

  const changeInput = async (e) => {
    const val = e.target.value;
    setValue(val);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (val.length < 3) { setSuggestions([]); return; }
    timeoutRef.current = setTimeout(async () => {
      setIsSearching(true);
      try {
        const { data } = await axios.get(
          `${config.miruroBase}/suggestions?query=${encodeURIComponent(val)}`
        );
        // miruro suggestions format: { success, data: [...] }
        setSuggestions(data?.data?.slice(0, 6) || []);
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 400);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!value.trim()) return;
    navigate(`/search?q=${encodeURIComponent(value)}`);
    resetSearch();
  };

  const navigateToAnime = (id) => {
    navigate(`/anime/${id}`);
    resetSearch();
  };

  const resetSearch = () => {
    setValue("");
    setSuggestions([]);
    setShowSearchBar(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  return (
    <div className="relative z-[100]">
      <div
        className={`fixed w-full transition-all duration-300 ${
          scrolled
            ? "py-2 glass shadow-xl border-b border-violet-500/20"
            : "py-3 md:py-4 glass border-b border-violet-500/10"
        }`}
      >
        <div className="flex gap-2 px-4 md:px-8 lg:px-10 justify-between items-center">
          {/* Left */}
          <div className="flex gap-3 md:gap-5 items-center">
            <button
              className="menu cursor-pointer hover:text-primary transition-colors p-1"
              onClick={sidebarHandler}
              aria-label="Open menu"
            >
              <FaBars size={22} />
            </button>
            <Logo />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-6 items-center">
            {[
              { label: "Home", path: "/home" },
              { label: "Movies", path: "/animes/movie" },
              { label: "TV Series", path: "/animes/tv" },
              { label: "Popular", path: "/animes/most-popular" },
              { label: "Trending", path: "/trending" },
              { label: "Schedule", path: "/schedule" },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => { e.preventDefault(); navigate(item.path); }}
                className={`text-sm font-medium transition-all duration-200 relative group ${
                  location.pathname === item.path
                    ? "text-primary"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full transition-all duration-200 ${
                  location.pathname === item.path ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                }`} />
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-2 md:gap-3">
            <button
              className="p-2 text-gray-300 hover:text-primary transition-colors"
              onClick={() => setShowSearchBar(!showSearchBar)}
              aria-label="Search"
            >
              {showSearchBar ? <FaXmark size={20} /> : <FaSearch size={18} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {showSearchBar && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="px-4 md:px-8 lg:px-10 overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="relative mt-3 flex items-center">
                <input
                  autoFocus
                  value={value}
                  onChange={changeInput}
                  placeholder="Search anime..."
                  type="text"
                  className="w-full glass px-4 py-3 pr-24 text-sm md:text-base rounded-2xl border border-violet-500/20 focus:border-primary/50 transition-all outline-none placeholder:text-gray-500"
                />
                <div className="absolute right-3 flex items-center gap-2">
                  {value && (
                    <button
                      type="button"
                      onClick={() => { setValue(""); setSuggestions([]); }}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <FaXmark size={14} />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="bg-primary/20 hover:bg-primary/40 border border-primary/30 text-primary px-3 py-1.5 rounded-xl text-sm font-medium transition-all"
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* Suggestions */}
              <AnimatePresence>
                {(suggestions.length > 0 || (isSearching && value.length > 2)) && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="glass rounded-2xl border border-violet-500/20 mt-2 overflow-hidden mb-3"
                  >
                    {isSearching ? (
                      <div className="py-4 text-center text-gray-400 text-sm">Searching...</div>
                    ) : (
                      suggestions.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => navigateToAnime(item.id)}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-violet-500/10 cursor-pointer transition-all border-b border-violet-500/10 last:border-b-0"
                        >
                          <img
                            src={item.image || item.poster || item.coverImage}
                            alt={item.title?.english || item.title}
                            className="w-9 h-12 object-cover rounded-lg flex-shrink-0"
                            onError={(e) => e.target.style.display = "none"}
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-sm line-clamp-1">
                              {item.title?.english || item.title?.romaji || item.title}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                              {item.type} {item.status ? `• ${item.status}` : ""}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                    {suggestions.length > 0 && (
                      <button
                        onClick={handleSubmit}
                        className="w-full py-2.5 text-sm font-semibold text-center bg-gradient-to-r from-violet-600/40 to-cyan-600/40 hover:from-violet-600/60 hover:to-cyan-600/60 transition-all"
                      >
                        View all results →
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
