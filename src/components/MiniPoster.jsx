import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MiniPoster = ({ item }) => {
  // Normalize miruro / legacy format
  const id = item.id;
  const title = item.title?.english || item.title?.romaji || item.title;
  const poster = item.image || item.cover || item.poster;
  const type = item.type || item.format;
  const eps = item.totalEpisodes || item.episodes;

  return (
    <motion.div
      className="flex border-b border-violet-500/10 last:border-b-0 pb-3 items-center gap-3 group hover:bg-violet-500/5 p-2 rounded-xl transition-all duration-200"
      whileHover={{ x: 3 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <Link to={`/anime/${id}`}>
        <div className="relative overflow-hidden rounded-lg flex-shrink-0 w-14 h-[60px] bg-surface">
          <img
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            src={poster}
            alt={title}
            loading="lazy"
          />
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/anime/${id}`}>
          <h2 className="text-sm font-medium hover:text-primary mb-1 line-clamp-2 transition-colors">
            {title}
          </h2>
        </Link>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          {type && <span>{type}</span>}
          {eps && (
            <>
              <span className="w-1 h-1 bg-primary rounded-full" />
              <span>{eps} eps</span>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MiniPoster;
