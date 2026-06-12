import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Logo = () => {
  return (
    <Link to={"/home"}>
      <motion.div
        className="flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        {/* SVG Logo Icon */}
        <div className="ms-logo-icon">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7"/>
                <stop offset="50%" stopColor="#06b6d4"/>
                <stop offset="100%" stopColor="#ec4899"/>
              </linearGradient>
            </defs>
            <rect width="36" height="36" rx="10" fill="url(#logoGrad)" opacity="0.15"/>
            <rect x="1" y="1" width="34" height="34" rx="9" stroke="url(#logoGrad)" strokeWidth="1.5"/>
            {/* Play triangle */}
            <polygon points="13,10 13,26 27,18" fill="url(#logoGrad)"/>
            {/* MS dot */}
            <circle cx="8" cy="18" r="2.5" fill="#a855f7"/>
          </svg>
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-xs font-semibold text-purple-400 tracking-[0.2em] uppercase">MS</span>
          <h1 className="text-xl md:text-2xl font-black bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent select-none leading-none">
            Anime
          </h1>
        </div>
      </motion.div>
    </Link>
  );
};

export default Logo;
