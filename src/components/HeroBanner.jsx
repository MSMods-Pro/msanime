import { FaCirclePlay, FaClock } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./hero.css";
import { Link } from "react-router-dom";

const norm = (item) => ({
  id:       item?.id ?? item?.anilistId ?? "",
  title:    item?.title?.english || item?.title?.romaji || item?.title || item?.name || "Unknown",
  poster:   item?.image || item?.cover || item?.poster || item?.bannerImage || item?.coverImage || "",
  banner:   item?.bannerImage || item?.image || item?.cover || "",
  type:     item?.type || item?.format || "",
  duration: item?.duration || "",
  rank:     item?.rank || "",
  quality:  item?.quality || "HD",
  synopsis: (item?.description || item?.synopsis || "")
    .replace(/<[^>]*>/g, "").slice(0, 180),
  eps:      item?.totalEpisodes || item?.episodes || "",
});

const HeroBanner = ({ slides = [] }) => {
  if (!slides?.length) return null;

  return (
    <Swiper
      speed={300}
      grabCursor
      modules={[Navigation, Pagination, Autoplay]}
      slidesPerView={1}
      loop={slides.length > 1}
      autoplay={{ delay: 4500, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      navigation
      className="slider h-[44vh] pt-10 mb-5 sm:h-[48vh] md:h-[56vh] xl:h-[calc(100vh-280px)]"
    >
      {slides.map((raw, i) => {
        const item = norm(raw);
        return (
          <SwiperSlide key={item.id || i} className="relative h-full overflow-hidden bg-[#0a0a0f]">
            {/* BG image */}
            <div className="absolute right-0 top-0 bottom-0 w-full md:w-3/4 overflow-hidden">
              {item.banner && (
                <img className="h-full w-full object-cover object-center"
                  loading="lazy" alt="" src={item.banner}
                  onError={(e) => { e.target.style.display = "none"; }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/65 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute left-0 bottom-0 top-0 z-10 flex flex-col justify-end md:justify-center px-5 md:px-12 pb-10 md:pb-0 max-w-lg">
              {item.rank && (
                <span className="text-xs font-bold text-orange-400 mb-2">#{item.rank} Spotlight</span>
              )}
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold mb-2 line-clamp-2 leading-tight">
                {item.title}
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-gray-300 mb-3">
                {item.type && (
                  <span className="flex items-center gap-1"><FaCirclePlay size={10} className="text-primary" />{item.type}</span>
                )}
                {item.duration && (
                  <span className="flex items-center gap-1"><FaClock size={10} className="text-cyan-400" />{item.duration}</span>
                )}
                {item.eps && <span className="text-gray-400">{item.eps} eps</span>}
                <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded border border-primary/30">
                  {item.quality}
                </span>
              </div>
              {item.synopsis && (
                <p className="text-xs text-gray-400 line-clamp-2 mb-4 hidden sm:block leading-relaxed">
                  {item.synopsis}
                </p>
              )}
              <div className="flex gap-2.5">
                <Link to={`/watch/${item.id}`}
                  className="flex items-center gap-2 bg-primary hover:opacity-90 text-black font-bold px-4 py-2 rounded-xl text-sm transition-all shadow-lg shadow-violet-500/30">
                  <FaCirclePlay size={13} /> Watch
                </Link>
                <Link to={`/anime/${item.id}`}
                  className="flex items-center gap-2 glass border border-white/20 hover:border-primary/50 text-white font-medium px-4 py-2 rounded-xl text-sm transition-all">
                  Details <FaAngleRight size={11} />
                </Link>
              </div>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default HeroBanner;
