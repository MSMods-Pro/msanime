import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { motion } from "framer-motion";
import { FaPlay, FaStar } from "react-icons/fa";

const Image = ({ data }) => {
  // Normalize miruro / legacy
  const id = data.id;
  const title = data.title?.english || data.title?.romaji || data.title;
  const poster = data.image || data.cover || data.poster;
  const type = data.type || data.format;
  const eps = data.totalEpisodes || data.episodes;
  const rating = data.rating || data.rated;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link to={`/anime/${id}`}>
        <div className="relative rounded-xl w-full pb-[145%] mb-2 overflow-hidden bg-surface/50 border border-white/5 group-hover:border-primary/30 transition-all duration-300">
          <LazyLoadImage
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
            wrapperClassName="absolute inset-0 w-full h-full"
            effect="blur"
            src={poster}
            alt={title}
          />

          {/* Rating badge */}
          {rating && (
            <div className="absolute top-1.5 right-1.5 flex items-center gap-0.5 bg-black/70 backdrop-blur-sm text-yellow-400 text-[10px] font-bold px-1.5 py-0.5 rounded-md">
              <FaStar size={8} /> {rating}
            </div>
          )}

          {/* Episode count */}
          {eps && (
            <div className="absolute top-1.5 left-1.5 bg-black/70 backdrop-blur-sm text-[10px] font-semibold px-1.5 py-0.5 rounded-md text-cyan-300">
              EP {eps}
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-primary/90 rounded-full p-3 shadow-lg shadow-violet-500/30 transform scale-90 group-hover:scale-100 transition-transform">
              <FaPlay className="text-black text-sm" />
            </div>
          </div>
        </div>
      </Link>

      <Link to={`/anime/${id}`}>
        <h2
          title={title}
          className="text-xs sm:text-sm font-medium line-clamp-2 hover:text-primary transition-colors leading-snug mb-1"
        >
          {title}
        </h2>
      </Link>
      {type && (
        <p className="text-xs text-gray-500">{type}</p>
      )}
    </motion.div>
  );
};

export default Image;
