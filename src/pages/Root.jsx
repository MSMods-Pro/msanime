import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaPlay, FaFire } from "react-icons/fa";
import { motion } from "framer-motion";
import Logo from "../components/Logo";

const Root = () => {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center relative overflow-hidden bg-[#0a0a0f]">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: "1s"}} />
        <div className="absolute -bottom-40 left-1/3 w-72 h-72 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}} />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }} />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center px-4 w-full max-w-xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-6"
        >
          <Logo />
        </motion.div>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 text-center text-sm md:text-base mb-8"
        >
          Stream thousands of anime — free, fast, HD
        </motion.h2>

        {/* Search */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full flex gap-2 mb-6"
        >
          <div className="flex-1 flex items-center glass border border-violet-500/20 rounded-2xl overflow-hidden focus-within:border-primary/50 transition-all">
            <FaSearch className="text-gray-500 ml-4 flex-shrink-0" size={14} />
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              type="text"
              placeholder="Search anime..."
              className="flex-1 bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-gray-600"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-3.5 bg-primary text-black font-bold rounded-2xl hover:opacity-90 transition-opacity text-sm"
          >
            <FaSearch size={16} />
          </button>
        </motion.form>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex gap-3 w-full"
        >
          <Link
            to="/home"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 text-white font-bold rounded-2xl transition-all text-sm shadow-lg shadow-violet-500/25"
          >
            <FaPlay size={13} /> Explore Anime
          </Link>
          <Link
            to="/trending"
            className="flex items-center justify-center gap-2 py-3 px-5 glass border border-violet-500/20 hover:border-primary/50 text-gray-300 font-medium rounded-2xl transition-all text-sm"
          >
            <FaFire size={13} className="text-orange-400" /> Trending
          </Link>
        </motion.div>

        {/* Quick genre links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-2 mt-8"
        >
          {["Action", "Romance", "Isekai", "Shounen", "Comedy", "Horror"].map((g) => (
            <Link
              key={g}
              to={`/genre/${g.toLowerCase()}`}
              className="text-xs px-3 py-1.5 glass border border-white/8 text-gray-400 rounded-full hover:text-primary hover:border-primary/30 transition-all"
            >
              {g}
            </Link>
          ))}
        </motion.div>

        <p className="mt-10 text-xs text-gray-700 text-center">
          By using MSAnime, you agree that we are not responsible for content hosted on third-party servers.
        </p>
      </motion.div>
    </div>
  );
};

export default Root;
