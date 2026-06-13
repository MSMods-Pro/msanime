import { Link, useParams, useNavigate } from "react-router-dom";
import PageNotFound from "./PageNotFound";
import { useApi } from "../services/useApi";
import Loader from "../components/Loader";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";
import { useState } from "react";
import {
  FaWindowClose, FaPlay, FaStar, FaCalendar, FaClock, FaUsers,
} from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa6";

// Normalize anime object from any format
const norm = (item) => ({
  id:      item?.id ?? item?.anilistId,
  title:   item?.title?.english || item?.title?.romaji || item?.title || "",
  poster:  item?.image || item?.cover || item?.poster || item?.coverImage || "",
  type:    item?.type || item?.format || "",
  relType: item?.relationType || item?.relation || item?.type || "",
});

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bigPoster, setBigPoster] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  // miruro: /info/{anilist_id}
  const { data: res, isError, isLoading } = useApi(`/info/${id}`);

  if (isError) return <PageNotFound />;

  // Miruro wraps in { success, data } — already unwrapped by fetchApi
  const data = res?.data || res || {};
  const isEmpty = !data?.title && !isLoading;

  const title    = data?.title?.english || data?.title?.romaji || data?.title || id;
  const cover    = data?.image || data?.cover || data?.poster || data?.coverImage;
  const banner   = data?.bannerImage || data?.cover;
  const synopsis = (data?.description || data?.synopsis || "No description available.")
    .replace(/<[^>]*>/g, "");

  return (
    <main className={`pb-20 md:pb-0 ${bigPoster ? "h-dvh overflow-hidden" : ""}`}>
      {bigPoster && (
        <div
          className="fixed inset-0 flex justify-center items-center z-[200] bg-black/80 backdrop-blur-sm"
          onClick={() => setBigPoster(null)}
        >
          <div className="relative max-w-sm w-full mx-4">
            <button className="absolute -top-3 -right-3 z-10 bg-black border border-white/20 rounded-full p-1.5 hover:text-primary">
              <FaWindowClose size={16} />
            </button>
            <img src={bigPoster} alt={title} className="rounded-2xl w-full shadow-2xl" />
          </div>
        </div>
      )}

      <Helmet>
        <title>{title} | MSAnime</title>
        <meta name="description" content={synopsis.slice(0, 150)} />
      </Helmet>

      {isLoading ? (
        <Loader className="h-dvh" />
      ) : isEmpty ? (
        <PageNotFound />
      ) : (
        <div className={`relative pt-14 ${bigPoster ? "blur-sm" : ""}`}>
          {/* Banner */}
          {banner && (
            <div className="relative h-48 md:h-64 w-full overflow-hidden">
              <img src={banner} alt="" className="w-full h-full object-cover object-top opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-transparent" />
            </div>
          )}

          {/* Info */}
          <div className={`px-4 md:px-8 ${banner ? "-mt-20" : "mt-6"} relative`}>
            <div className="flex gap-5 md:gap-8 items-end">
              {/* Poster */}
              {cover && (
                <div className="flex-shrink-0 cursor-pointer group" onClick={() => setBigPoster(cover)}>
                  <img
                    src={cover}
                    alt={title}
                    className="w-28 md:w-40 rounded-2xl shadow-2xl border-2 border-violet-500/20 group-hover:border-primary/50 transition-all"
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                </div>
              )}

              {/* Meta */}
              <div className="flex-1 min-w-0 pb-2">
                <h1 className="text-xl md:text-3xl font-bold line-clamp-2 mb-2 leading-tight">{title}</h1>
                {data?.title?.romaji && data.title.romaji !== title && (
                  <p className="text-sm text-gray-400 mb-3">{data.title.romaji}</p>
                )}
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {data?.rating && (
                    <span className="flex items-center gap-1 text-xs px-2.5 py-1 bg-yellow-500/15 text-yellow-400 rounded-full border border-yellow-500/20">
                      <FaStar size={10} /> {data.rating}
                    </span>
                  )}
                  {data?.type && (
                    <span className="text-xs px-2.5 py-1 bg-violet-500/15 text-violet-300 rounded-full border border-violet-500/20">
                      {data.type}
                    </span>
                  )}
                  {data?.status && (
                    <span className="text-xs px-2.5 py-1 bg-cyan-500/15 text-cyan-300 rounded-full border border-cyan-500/20">
                      {data.status}
                    </span>
                  )}
                  {(data?.totalEpisodes || data?.episodes) && (
                    <span className="text-xs px-2.5 py-1 glass border border-white/10 text-gray-300 rounded-full">
                      {data.totalEpisodes || data.episodes} eps
                    </span>
                  )}
                </div>
                {/* Genres */}
                {data?.genres?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {data.genres.slice(0, 5).map((g) => (
                      <Link key={g} to={`/animes/genre/${g.toLowerCase()}`}
                        className="text-xs px-2.5 py-1 glass border border-violet-500/15 text-gray-400 hover:text-primary hover:border-primary/40 rounded-full transition-all">
                        {g}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => navigate(`/watch/${id}`)}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary text-black font-bold py-2.5 px-6 rounded-2xl hover:opacity-90 transition-all"
              >
                <FaPlay size={13} /> Watch Now
              </button>
              <Link to={`/watch/${id}`}
                className="flex items-center gap-2 glass border border-violet-500/20 text-gray-300 font-medium py-2.5 px-5 rounded-2xl hover:border-primary/40 transition-all text-sm">
                Episodes <FaAngleRight size={12} />
              </Link>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mt-6 border-b border-white/10">
              {["overview", "characters", "related"].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-sm font-medium capitalize transition-all border-b-2 -mb-px ${
                    activeTab === tab ? "border-primary text-primary" : "border-transparent text-gray-400 hover:text-gray-200"
                  }`}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="mt-5 pb-8">
              {activeTab === "overview" && (
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <h3 className="font-semibold mb-2 text-gray-200">Synopsis</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{synopsis}</p>
                  </div>
                  <div className="space-y-3 text-sm">
                    {[
                      { icon: <FaCalendar />, label: "Season",     val: data?.season },
                      { icon: <FaClock />,    label: "Duration",   val: data?.duration },
                      { icon: <FaUsers />,    label: "Studios",    val: data?.studios?.join(", ") },
                      { icon: <FaStar />,     label: "Popularity", val: data?.popularity },
                      { label: "Released",  val: data?.releaseDate || data?.startDate?.year },
                      { label: "Country",   val: data?.countryOfOrigin },
                    ].filter(r => r.val).map(({ icon, label, val }) => (
                      <div key={label} className="flex items-start gap-2.5 text-gray-400">
                        {icon && <span className="text-violet-400 mt-0.5">{icon}</span>}
                        <span className="text-gray-500 shrink-0">{label}:</span>
                        <span className="text-gray-300">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "characters" && (
                <div>
                  {data?.characters?.length ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {data.characters.slice(0, 15).map((char, i) => {
                        const name = char?.name?.full || char?.name || "Unknown";
                        const img  = char?.image;
                        return (
                          <div key={i} className="glass border border-white/8 rounded-xl overflow-hidden">
                            {img && (
                              <img src={img} alt={name}
                                className="w-full aspect-[3/4] object-cover object-top"
                                onError={(e) => { e.target.style.display = "none"; }}
                              />
                            )}
                            <div className="p-2">
                              <p className="text-xs font-medium line-clamp-1">{name}</p>
                              <p className="text-xs text-gray-500 mt-0.5">{char?.role}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500 py-8 text-center">No character data available</p>
                  )}
                </div>
              )}

              {activeTab === "related" && (
                <div>
                  {data?.relations?.length ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {data.relations.map((rel, i) => {
                        const n = norm(rel);
                        if (!n.id) return null;
                        return (
                          <Link key={i} to={`/anime/${n.id}`}
                            className="glass border border-white/8 rounded-xl overflow-hidden group hover:border-primary/30 transition-all">
                            {n.poster && (
                              <img src={n.poster} alt={n.title}
                                className="w-full aspect-[3/4] object-cover group-hover:opacity-80 transition-opacity"
                                onError={(e) => { e.target.style.display = "none"; }}
                              />
                            )}
                            <div className="p-2">
                              <p className="text-xs font-medium line-clamp-2">{n.title}</p>
                              <p className="text-xs text-violet-400 mt-0.5">{n.relType}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500 py-8 text-center">No related anime found</p>
                  )}
                </div>
              )}
            </div>
          </div>
          <Footer />
        </div>
      )}
    </main>
  );
};

export default DetailPage;
