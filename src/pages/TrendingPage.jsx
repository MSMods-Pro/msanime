import { useApi } from "../services/useApi";
import Loader from "../components/Loader";
import Image from "../components/Image";
import Heading from "../components/Heading";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";

const TrendingPage = () => {
  const { data, isLoading, isError, refetch } = useApi("/trending");

  // miruro /trending: { results: [...] } or array
  const raw = data?.data || data || {};
  const items = raw?.results || (Array.isArray(raw) ? raw : []);

  return (
    <div className="pt-20 pb-24 md:pb-4">
      <Helmet><title>Trending Anime | MSAnime</title></Helmet>
      <Heading>Trending Now 🔥</Heading>
      {isLoading ? (
        <Loader className="h-60" />
      ) : isError ? (
        <div className="flex flex-col items-center py-20 gap-3">
          <p className="text-gray-400">Failed to load trending</p>
          <button onClick={() => refetch()} className="px-5 py-2 bg-primary/20 text-primary border border-primary/30 rounded-xl text-sm">Retry</button>
        </div>
      ) : (
        <div className="flex flex-wrap justify-around px-2">
          {items.map((item, i) => <div key={item.id || i} className="flw-item"><Image data={item} /></div>)}
        </div>
      )}
      <Footer />
    </div>
  );
};

export default TrendingPage;
