import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router-dom";
import Heading from "../components/Heading";

const TrendingLayout = ({ data = [] }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="trending mt-5 px-2 md:px-0">
      <Heading className="mb-3">🔥 Trending Now</Heading>
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 5000, disableOnInteraction: true }}
        breakpoints={{
          0: { slidesPerView: 3, spaceBetween: 8 },
          640: { slidesPerView: 4, spaceBetween: 10 },
          800: { slidesPerView: 5, spaceBetween: 10 },
          1024: { slidesPerView: 6, spaceBetween: 12 },
          1320: { slidesPerView: 7, spaceBetween: 12 },
        }}
      >
        {data.map((item, i) => {
          const id = item.id;
          const title = item.title?.english || item.title?.romaji || item.title;
          const poster = item.image || item.cover || item.poster;
          const rank = item.rank || (i + 1);

          return (
            <SwiperSlide key={id || i}>
              <Link
                to={`/anime/${id}`}
                className="group block relative overflow-hidden rounded-xl aspect-[2/3] border border-white/5 hover:border-primary/30 transition-all"
              >
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  src={poster}
                  alt={title}
                />
                {/* Rank badge */}
                <div className="absolute top-1.5 left-1.5 w-6 h-6 bg-primary text-black text-xs font-black rounded-md flex items-center justify-center shadow-lg">
                  {rank}
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="absolute bottom-2 left-2 right-2 text-xs font-medium text-white line-clamp-2">
                    {title}
                  </p>
                </div>
              </Link>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default TrendingLayout;
