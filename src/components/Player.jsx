import { useState } from "react";
import { TbPlayerTrackPrevFilled, TbPlayerTrackNextFilled } from "react-icons/tb";
import { FaExpand } from "react-icons/fa";
import config from "../config/config";

const Player = ({ animeId, episode, episodeNumber, changeEpisode, hasNextEp, hasPrevEp }) => {
  const [category, setCategory] = useState("sub");
  const [server, setServer] = useState("vidwish");

  // Build stream URL using miruro watch endpoint:
  // /api/v2/miruro/watch/{provider}/{anilist_id}/{category}/{slug}
  const getStreamUrl = () => {
    const epSlug = episode?.id || episodeNumber;
    if (server === "vidwish") {
      return `https://vidwish.live/stream/s-2/${epSlug}/${category}`;
    }
    if (server === "megaplay") {
      return `https://megaplay.buzz/stream/s-2/${epSlug}/${category}`;
    }
    // miruro embed
    return `https://miruro.to/watch?id=${animeId}&ep=${episodeNumber}`;
  };

  const servers = [
    { id: "vidwish", label: "VidWish" },
    { id: "megaplay", label: "MegaPlay" },
    { id: "miruro", label: "Miruro" },
  ];

  return (
    <div className="w-full mx-2 md:mx-0 rounded-2xl overflow-hidden border border-violet-500/15 shadow-2xl">
      {/* Player frame */}
      <div className="relative w-full aspect-video bg-black">
        <iframe
          key={`${server}-${category}-${episodeNumber}`}
          src={getStreamUrl()}
          width="100%"
          height="100%"
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture"
          className="absolute inset-0"
        />
      </div>

      {/* Controls bar */}
      <div className="glass border-t border-violet-500/10 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
        {/* Left: servers */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-gray-500 mr-1">Server:</span>
          {servers.map((s) => (
            <button
              key={s.id}
              onClick={() => setServer(s.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                server === s.id
                  ? "bg-primary text-black"
                  : "bg-white/8 text-gray-300 hover:bg-white/12"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Middle: SUB/DUB */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-gray-500 mr-1">Audio:</span>
          {["sub", "dub"].map((type) => (
            <button
              key={type}
              onClick={() => setCategory(type)}
              className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-all ${
                category === type
                  ? "bg-cyan-500 text-black"
                  : "bg-white/8 text-gray-300 hover:bg-white/12"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Right: Prev/Next */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">
            Ep {episode?.number || episodeNumber}
            {episode?.isFiller && (
              <span className="ml-1.5 text-yellow-400 text-[10px]">Filler</span>
            )}
          </span>
          <div className="flex gap-1.5">
            <button
              title="Previous episode"
              disabled={!hasPrevEp}
              onClick={() => changeEpisode("prev")}
              className="p-1.5 rounded-lg bg-white/8 text-gray-300 hover:bg-primary/20 hover:text-primary disabled:opacity-30 transition-all"
            >
              <TbPlayerTrackPrevFilled size={14} />
            </button>
            <button
              title="Next episode"
              disabled={!hasNextEp}
              onClick={() => changeEpisode("next")}
              className="p-1.5 rounded-lg bg-white/8 text-gray-300 hover:bg-primary/20 hover:text-primary disabled:opacity-30 transition-all"
            >
              <TbPlayerTrackNextFilled size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
