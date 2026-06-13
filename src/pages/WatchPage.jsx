import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Loader from "../components/Loader";
import Player from "../components/Player";
import { useApi } from "../services/useApi";
import PageNotFound from "./PageNotFound";
import { MdTableRows } from "react-icons/md";
import { HiMiniViewColumns } from "react-icons/hi2";
import { Helmet } from "react-helmet";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const WatchPage = () => {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [layout, setLayout] = useState("row");

  const ep = searchParams.get("ep");

  // miruro episodes: /episodes/{anilist_id}
  const { data: epRes, isError, isLoading } = useApi(`/episodes/${id}`);

  // miruro returns array directly or { data: [...] }
  const episodes = Array.isArray(epRes)
    ? epRes
    : Array.isArray(epRes?.data)
    ? epRes.data
    : Array.isArray(epRes?.episodes)
    ? epRes.episodes
    : [];

  const updateParams = (newEp) => {
    setSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set("ep", newEp);
      return p;
    });
  };

  useEffect(() => {
    if (!ep && episodes.length > 0) {
      const first = episodes[0];
      updateParams(first.number ?? first.id ?? "1");
    }
  }, [ep, episodes.length]);

  if (isError) return <PageNotFound />;
  if (isLoading) return <Loader className="h-screen" />;
  if (episodes.length === 0) return (
    <div className="flex flex-col items-center justify-center h-dvh gap-3">
      <p className="text-gray-400">No episodes found</p>
      <Link to={`/anime/${id}`} className="text-primary hover:underline text-sm">← Back to Details</Link>
    </div>
  );

  const currentEp = episodes.find(
    (e) => String(e.number ?? e.id) === String(ep)
  ) || episodes[0];

  const currentIdx = episodes.indexOf(currentEp);
  const hasNext = currentIdx < episodes.length - 1;
  const hasPrev = currentIdx > 0;

  const changeEp = (dir) => {
    if (dir === "next" && hasNext) updateParams(episodes[currentIdx + 1].number ?? episodes[currentIdx + 1].id);
    if (dir === "prev" && hasPrev) updateParams(episodes[currentIdx - 1].number ?? episodes[currentIdx - 1].id);
  };

  const animeTitle = (currentEp?.title || id)?.toString().split("-").slice(0, 3).join(" ");
  const epNum = currentEp?.number ?? currentEp?.id ?? ep;

  return (
    <div className="pt-14 pb-20 md:pb-4 max-w-screen-xl mx-auto px-0 md:px-2">
      <Helmet>
        <title>Episode {epNum} | MSAnime</title>
      </Helmet>

      <div className="flex flex-col gap-3">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs mx-3 text-gray-400 mt-2 flex-wrap">
          <Link to="/home" className="hover:text-primary">Home</Link>
          <span>›</span>
          <Link to={`/anime/${id}`} className="hover:text-primary truncate max-w-[140px]">{animeTitle}</Link>
          <span>›</span>
          <span className="text-gray-300">Ep {epNum}</span>
        </div>

        {/* Player */}
        <Player
          animeId={id}
          episode={currentEp}
          episodeNumber={epNum}
          changeEpisode={changeEp}
          hasNextEp={hasNext}
          hasPrevEp={hasPrev}
        />

        {/* Controls */}
        <div className="flex items-center justify-between px-3">
          <div className="flex gap-2">
            <button onClick={() => changeEp("prev")} disabled={!hasPrev}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs glass border border-violet-500/20 rounded-xl disabled:opacity-30 hover:border-primary/50 transition-all">
              <FaChevronLeft size={10} /> Prev
            </button>
            <button onClick={() => changeEp("next")} disabled={!hasNext}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs glass border border-violet-500/20 rounded-xl disabled:opacity-30 hover:border-primary/50 transition-all">
              Next <FaChevronRight size={10} />
            </button>
          </div>
          <div className="flex gap-1.5 items-center">
            <span className="text-xs text-gray-500 mr-1">{episodes.length} eps</span>
            <button onClick={() => setLayout("row")}
              className={`p-2 rounded-lg transition-all ${layout === "row" ? "bg-primary text-black" : "glass border border-violet-500/20 text-gray-400"}`}>
              <MdTableRows size={16} />
            </button>
            <button onClick={() => setLayout("column")}
              className={`p-2 rounded-lg transition-all ${layout === "column" ? "bg-primary text-black" : "glass border border-violet-500/20 text-gray-400"}`}>
              <HiMiniViewColumns size={16} />
            </button>
          </div>
        </div>

        {/* Episode list */}
        <div className="mx-3 mb-4">
          <div className={`max-h-[40vh] overflow-y-auto rounded-xl glass border border-violet-500/10 p-2 grid gap-1
            ${layout === "row" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-5 sm:grid-cols-8 md:grid-cols-12"}`}>
            {episodes.map((episode) => {
              const num = episode.number ?? episode.id;
              const active = String(num) === String(ep ?? epNum);
              return (
                <button key={num} onClick={() => updateParams(num)}
                  className={`transition-all rounded-lg text-sm font-medium ${
                    layout === "row"
                      ? `flex items-center gap-3 px-3 py-2.5 text-left ${active
                          ? "bg-primary/20 border border-primary/40 text-primary"
                          : "hover:bg-violet-500/10 border border-transparent"}`
                      : `aspect-square flex items-center justify-center ${active
                          ? "bg-primary text-black"
                          : "bg-white/5 hover:bg-white/10 text-gray-300"}`
                  }`}>
                  {layout === "row" ? (
                    <>
                      <span className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 ${active ? "bg-primary text-black" : "bg-white/10"}`}>
                        {num}
                      </span>
                      <span className="line-clamp-1 text-xs">{episode.title || `Episode ${num}`}</span>
                      {episode.isFiller && (
                        <span className="ml-auto text-[10px] bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded flex-shrink-0">Filler</span>
                      )}
                    </>
                  ) : num}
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
