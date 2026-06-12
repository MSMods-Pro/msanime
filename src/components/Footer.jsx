import Logo from "./Logo";
import { Link } from "react-router-dom";
import { FaGithub, FaTelegram, FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 mb-4">
      <div className="glass rounded-2xl border border-violet-500/10 p-6 mx-2 md:mx-4">
        <div className="flex justify-center mb-5">
          <Logo />
        </div>

        <div className="border-t border-violet-500/10 my-5" />

        <div className="flex flex-col items-center gap-3">
          <p className="text-xs text-center text-gray-500 max-w-lg">
            MSAnime does not store any files on its servers. We only link to media hosted on third-party services.
            All content is the property of their respective owners.
          </p>

          <div className="flex items-center gap-1.5 text-gray-400 text-sm">
            <span>Made with</span>
            <FaHeart className="text-pink-500 animate-pulse" size={12} />
            <span>by MSMods</span>
          </div>

          {/* Social */}
          <div className="flex gap-5 mt-2">
            <motion.a
              href="https://github.com/MSMods-Pro"
              target="_blank" rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <FaGithub size={22} />
            </motion.a>
            <motion.a
              href="https://t.me/MSModsPro"
              target="_blank" rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
              whileHover={{ scale: 1.2, rotate: -5 }}
            >
              <FaTelegram size={22} />
            </motion.a>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-4 mt-3 text-xs text-gray-500">
            {[
              { label: "Home", to: "/home" },
              { label: "Movies", to: "/animes/movie" },
              { label: "TV Series", to: "/animes/tv" },
              { label: "Trending", to: "/trending" },
              { label: "Schedule", to: "/schedule" },
              { label: "Popular", to: "/animes/most-popular" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="hover:text-primary transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          <p className="text-gray-600 text-xs mt-3">
            © {year} MSAnime. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
