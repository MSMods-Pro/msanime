import { useState } from "react";
import { TbPlayerTrackPrevFilled, TbPlayerTrackNextFilled } from "react-icons/tb";
import config from "../config/config";

const SERVERS = [
  { id: "vidwish", label: "VidWish" },
  { id: "megaplay", label: "MegaPlay" },
  { id: "miruro", label: "Miruro" },
  { id: "yugenanime", label: "Yugena" },
];

const Player = ({ animeId, episode, episodeNumber, changeEpisode, hasNextEp, hasPrevEp }) => {
  const [category, setCategory] = useState("sub");
  const [server, setServer] = useState("vidwish");

  const epId   = episode?.id    || episodeNumber;
  const epNum  = episode?.number ?? episodeNumber;

  const getStreamUrl = () => {
    switch (server) {
      case "vidwish":
        return `https://vidwish.live/stream/s-2/${epId}/${category}`;
      case "megaplay":
        return `https://megaplay.buzz/stream/s-2/${epId}/${category}`;
      case "yugenanime":
        return `https://yugenanime.tv/watch/${animeId}/${epNum}/?player=local&server=1`;
      case "miruro":
      default:
        return `https://miruro.to/watch?id=${animeId}&ep=${epNum}`;
    }
  };

  return (
    <div className="w-full rounded-none md:rounded-2xl overflow-hidden border-0 md:border border-violet-500/15 shadow-2xl md:mx-0">
      {/* Video frame */}
      <div className="relative w-full bg-black" style={{ aspectRatio: "16/9" }}>
        <iframe
          key={`${server}-${category}-${epNum}`}
          src={getStreamUrl()}
          width="100%"
          height="100%"
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          className="absolute inset-0 w-full h-full"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Controls */}
      <div className="glass border-t border-violet-500/10 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
        {/* Servers */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] text-gray-500 mr-1">Server:</span>
          {SERVERS.map((s) => (
            <button key={s.id} onClick={() => setServer(s.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                server === s.id ? "bg-primary text-black" : "bg-white/8 text-gray-300 hover:bg-white/12"
              }`}>
              {s.label}
            </button>
          ))}
        </div>

        {/* SUB/DUB + Nav */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-gray-500">Audio:</span>
          {["sub", "dub"].map((t) => (
            <button key={t} onClick={() => setCategory(t)}
              className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-all ${
                category === t ? "bg-cyan-500 text-black" : "bg-white/8 text-gray-300 hover:bg-white/12"
              }`}>
              {t}
            </button>
          ))}
          <div className="flex gap-1.5 ml-1">
            <button title="Prev ep" disabled={!hasPrevEp} onClick={() => changeEpisode("prev")}
              className="p-1.5 rounded-lg bg-white/8 text-gray-300 hover:bg-primary/20 hover:text-primary disabled:opacity-30 transition-all">
              <TbPlayerTrackPrevFilled size={14} />
            </button>
            <button title="Next ep" disabled={!hasNextEp} onClick={() => changeEpisode("next")}
              className="p-1.5 rounded-lg bg-white/8 text-gray-300 hover:bg-primary/20 hover:text-primary disabled:opacity-30 transition-all">
              <TbPlayerTrackNextFilled size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
