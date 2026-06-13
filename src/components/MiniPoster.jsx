import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MiniPoster = ({ item }) => {
  const id     = item?.id;
  const title  = item?.title?.english || item?.title?.romaji || item?.title || item?.name || "Unknown";
  const poster = item?.image || item?.cover || item?.poster || item?.coverImage || "";
  const type   = item?.type || item?.format || "";
  const eps    = item?.totalEpisodes || item?.episodes || "";

  return (
    <motion.div
      className="flex border-b border-violet-500/10 last:border-b-0 items-center gap-3 group hover:bg-violet-500/5 px-2 py-2.5 rounded-xl transition-all duration-200"
      whileHover={{ x: 3 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <Link to={`/anime/${id}`} className="flex-shrink-0">
        <div className="relative overflow-hidden rounded-lg w-12 h-16 bg-[#1a1a2e]">
          {poster && (
            <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform"
              src={poster} alt={title} loading="lazy"
              onError={(e) => { e.target.style.display = "none"; }}
            />
          )}
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/anime/${id}`}>
          <h2 className="text-xs font-medium hover:text-primary mb-1 line-clamp-2 transition-colors">{title}</h2>
        </Link>
        <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
          {type && <span>{type}</span>}
          {eps && <><span className="w-1 h-1 bg-primary/60 rounded-full" /><span>{eps} eps</span></>}
        </div>
      </div>
    </motion.div>
  );
};

export default MiniPoster;
