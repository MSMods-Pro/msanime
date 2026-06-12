import { useFullUrl } from "../services/useApi";
import Loader from "../components/Loader";
import Image from "../components/Image";
import Heading from "../components/Heading";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";
import config from "../config/config";

const TrendingPage = () => {
  const { data, isLoading } = useFullUrl(`${config.miruroBase}/trending`);
  const items = data?.data?.results || data?.data || [];

  return (
    <div className="pt-20 pb-24 md:pb-4">
      <Helmet>
        <title>Trending Anime | MSAnime</title>
      </Helmet>
      <Heading>Trending Now 🔥</Heading>
      {isLoading ? (
        <Loader className="h-60" />
      ) : (
        <div className="flex flex-wrap justify-around px-2">
          {items.map((item, i) => (
            <div key={item.id || i} className="flw-item">
              <Image data={{
                id: item.id,
                title: item.title?.english || item.title?.romaji || item.title,
                poster: item.image || item.cover,
                type: item.type,
                episodes: item.totalEpisodes || item.episodes,
              }} />
            </div>
          ))}
        </div>
      )}
      <Footer />
    </div>
  );
};

export default TrendingPage;
