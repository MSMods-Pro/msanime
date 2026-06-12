import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Loader from "../components/Loader";
import Player from "../components/Player";
import { useFullUrl } from "../services/useApi";
import PageNotFound from "./PageNotFound";
import { MdTableRows } from "react-icons/md";
import { HiMiniViewColumns } from "react-icons/hi2";
import { Helmet } from "react-helmet";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import config from "../config/config";

const WatchPage = () => {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [layout, setLayout] = useState("row");

  const ep = searchParams.get("ep");

  // Fetch episodes from miruro
  const { data: epData, isError: epError } = useFullUrl(
    id ? `${config.miruroBase}/episodes/${id}` : null
  );

  const episodes = epData?.data || epData?.episodes || [];

  const updateParams = (newEp) => {
    setSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set("ep", newEp);
      return p;
    });
  };

  useEffect(() => {
    if (!ep && Array.isArray(episodes) && episodes.length > 0) {
      const firstEp = episodes[0];
      updateParams(firstEp.number || firstEp.id || "1");
    }
  }, [ep, episodes]);

  if (epError) return <PageNotFound />;
  if (!epData) return <Loader className="h-screen" />;

  const currentEp =
    episodes.find(
      (e) => String(e.number || e.id) === String(ep)
    ) || episodes[0];

  if (!currentEp) return <PageNotFound />;

  const currentIdx = episodes.indexOf(currentEp);
  const hasNextEp = currentIdx < episodes.length - 1;
  const hasPrevEp = currentIdx > 0;

  const changeEpisode = (dir) => {
    if (dir === "next" && hasNextEp) {
      const next = episodes[currentIdx + 1];
      updateParams(next.number || next.id);
    } else if (dir === "prev" && hasPrevEp) {
      const prev = episodes[currentIdx - 1];
      updateParams(prev.number || prev.id);
    }
  };

  const animeTitle = id.split("-").slice(0, 3).join(" ");

  return (
    <div className="bg-background pt-14 pb-20 md:pb-4 max-w-screen-xl mx-auto py-2 md:px-2">
      <Helmet>
        <title>Watch {animeTitle} Episode {currentEp.number} | MSAnime</title>
      </Helmet>

      <div className="flex flex-col gap-3">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mx-2 text-gray-400 mt-2">
          <Link to="/home" className="hover:text-primary transition-colors">Home</Link>
          <span>›</span>
          <Link to={`/anime/${id}`} className="hover:text-primary transition-colors capitalize">
            {animeTitle}
          </Link>
          <span>›</span>
          <span className="text-gray-300">Episode {currentEp.number}</span>
        </div>

        {/* Player */}
        {ep && (
          <Player
            animeId={id}
            episode={currentEp}
            episodeNumber={ep}
            changeEpisode={changeEpisode}
            hasNextEp={hasNextEp}
            hasPrevEp={hasPrevEp}
          />
        )}

        {/* Episode controls */}
        <div className="flex items-center justify-between px-2 mt-1">
          <div className="flex gap-2">
            <button
              onClick={() => changeEpisode("prev")}
              disabled={!hasPrevEp}
              className="flex items-center gap-2 px-3 py-1.5 text-sm glass border border-violet-500/20 rounded-xl disabled:opacity-30 hover:border-primary/50 transition-all"
            >
              <FaChevronLeft size={11} /> Prev
            </button>
            <button
              onClick={() => changeEpisode("next")}
              disabled={!hasNextEp}
              className="flex items-center gap-2 px-3 py-1.5 text-sm glass border border-violet-500/20 rounded-xl disabled:opacity-30 hover:border-primary/50 transition-all"
            >
              Next <FaChevronRight size={11} />
            </button>
          </div>
          <div className="flex gap-2">
            <button
              className={`p-2 rounded-lg transition-all ${layout === "row" ? "bg-primary text-black" : "glass border border-violet-500/20 text-gray-400"}`}
              onClick={() => setLayout("row")}
            >
              <MdTableRows size={18} />
            </button>
            <button
              className={`p-2 rounded-lg transition-all ${layout === "column" ? "bg-primary text-black" : "glass border border-violet-500/20 text-gray-400"}`}
              onClick={() => setLayout("column")}
            >
              <HiMiniViewColumns size={18} />
            </button>
          </div>
        </div>

        {/* Episodes list */}
        <div className="mx-2">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">
            {episodes.length} Episodes
          </h3>
          <div
            className={`max-h-[45vh] overflow-y-auto rounded-xl glass border border-violet-500/10 p-2 grid gap-1 ${
              layout === "row"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-5 sm:grid-cols-8 md:grid-cols-12"
            }`}
          >
            {episodes.map((episode) => {
              const epNum = episode.number || episode.id;
              const active = String(epNum) === String(ep);
              return (
                <button
                  key={epNum}
                  onClick={() => updateParams(epNum)}
                  className={`transition-all rounded-lg text-sm font-medium ${
                    layout === "row"
                      ? `flex items-center gap-3 px-3 py-2.5 text-left ${
                          active
                            ? "bg-primary/20 border border-primary/40 text-primary"
                            : "hover:bg-violet-500/10 border border-transparent"
                        }`
                      : `aspect-square flex items-center justify-center ${
                          active
                            ? "bg-primary text-black"
                            : "bg-white/5 hover:bg-white/10 text-gray-300"
                        }`
                  }`}
                >
                  {layout === "row" ? (
                    <>
                      <span className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        active ? "bg-primary text-black" : "bg-white/10"
                      }`}>
                        {epNum}
                      </span>
                      <span className="line-clamp-1">{episode.title || `Episode ${epNum}`}</span>
                      {episode.isFiller && (
                        <span className="ml-auto text-[10px] bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded">
                          Filler
                        </span>
                      )}
                    </>
                  ) : epNum}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchPage;
