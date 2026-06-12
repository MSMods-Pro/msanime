import { FaCirclePlay, FaClock, FaCalendarDay } from "react-icons/fa6";
import { FaAngleRight, FaFire } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./hero.css";
import { Link } from "react-router-dom";

const HeroBanner = ({ slides = [] }) => {
  if (!slides || slides.length === 0) return null;

  const normalizeSlide = (item) => ({
    id: item.id,
    title: item.title?.english || item.title?.romaji || item.title || "Unknown",
    poster: item.image || item.cover || item.poster || item.bannerImage,
    type: item.type || item.format,
    duration: item.duration,
    aired: item.season ? `${item.season} ${item.releaseDate || ""}` : item.aired,
    quality: item.quality || "HD",
    rank: item.rank || "",
    synopsis: (item.description || item.synopsis || "").replace(/<[^>]*>/g, "").slice(0, 200) + "...",
    episodes: item.totalEpisodes || item.episodes,
  });

  return (
    <Swiper
      speed={300}
      grabCursor={true}
      modules={[Navigation, Pagination, Autoplay]}
      slidesPerView={1}
      loop={slides.length > 1}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      navigation={true}
      className="slider h-[42vh] pt-10 mb-5 sm:h-[45vh] md:h-[55vh] xl:h-[calc(100vh-280px)]"
    >
      {slides.map((rawItem, i) => {
        const item = normalizeSlide(rawItem);
        return (
          <SwiperSlide
            key={item.id || i}
            className="relative h-full overflow-hidden bg-[#0a0a0f]"
          >
            {/* Background image */}
            <div className="absolute right-0 top-0 bottom-0 w-full md:w-3/4 overflow-hidden">
              <img
                className="h-full w-full object-cover object-center"
                loading="lazy"
                alt={item.title}
                src={item.poster}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/70 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute left-0 bottom-0 top-0 z-10 flex flex-col justify-end md:justify-center px-5 md:px-12 pb-8 md:pb-0 max-w-lg lg:max-w-xl">
              {item.rank && (
                <span className="flex items-center gap-1.5 text-xs font-bold text-orange-400 mb-2">
                  <FaFire size={11} /> #{item.rank} Spotlight
                </span>
              )}
              <h2 className="text-lg sm:text-2xl md:text-3xl xl:text-4xl font-bold mb-3 line-clamp-2 leading-tight">
                {item.title}
              </h2>

              {/* Meta */}
              <div className="text-xs text-gray-300 mb-3 gap-3 hidden sm:flex flex-wrap items-center">
                {item.type && (
                  <span className="flex items-center gap-1">
                    <FaCirclePlay size={11} className="text-primary" /> {item.type}
                  </span>
                )}
                {item.duration && (
                  <span className="flex items-center gap-1">
                    <FaClock size={11} className="text-cyan-400" /> {item.duration}
                  </span>
                )}
                {item.aired && (
                  <span className="flex items-center gap-1">
                    <FaCalendarDay size={11} className="text-pink-400" /> {item.aired}
                  </span>
                )}
                <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded border border-primary/30">
                  {item.quality}
                </span>
              </div>

              <p className="text-xs text-gray-400 line-clamp-2 mb-5 hidden md:block leading-relaxed">
                {item.synopsis}
              </p>

              <div className="flex gap-2.5">
                <Link
                  to={`/watch/${item.id}`}
                  className="flex items-center gap-2 bg-primary hover:opacity-90 text-black font-bold px-4 py-2 rounded-xl text-sm transition-all shadow-lg shadow-violet-500/30"
                >
                  <FaCirclePlay size={14} /> Watch Now
                </Link>
                <Link
                  to={`/anime/${item.id}`}
                  className="flex items-center gap-2 glass border border-white/20 hover:border-primary/50 text-white font-medium px-4 py-2 rounded-xl text-sm transition-all"
                >
                  Details <FaAngleRight size={12} />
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
