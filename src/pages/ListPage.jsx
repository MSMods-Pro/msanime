import { useState } from "react";
import { useParams } from "react-router-dom";
import { useFullUrl } from "../services/useApi";
import Loader from "../components/Loader";
import PageNotFound from "./PageNotFound";
import Image from "../components/Image";
import Heading from "../components/Heading";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";
import config from "../config/config";

// Map category → miruro endpoint
const CATEGORY_MAP = {
  "top-airing": "popular",
  "most-popular": "popular",
  "most-favorite": "popular",
  "completed": "recent",
  "recently-added": "recent",
  "recently-updated": "recent",
  "top-upcoming": "upcoming",
  "subbed-anime": "popular",
  "dubbed-anime": "popular",
  "movie": "popular",
  "tv": "popular",
  "ova": "popular",
  "ona": "popular",
  "special": "popular",
};

const ListPage = () => {
  const { category, query } = useParams();
  const [page, setPage] = useState(1);

  const isValid = Object.keys(CATEGORY_MAP).includes(category);
  if (!isValid) return <PageNotFound />;

  const miruroEndpoint = CATEGORY_MAP[category];
  const { data, isLoading, isError } = useFullUrl(
    `${config.miruroBase}/${miruroEndpoint}?page=${page}&perPage=24`
  );

  const items = data?.data?.results || data?.data || data?.results || [];
  const hasNext = data?.data?.hasNextPage || false;

  if (isError) return <PageNotFound />;

  return (
    <div className="list-page pt-20 pb-24 md:pb-4">
      <Helmet>
        <title>{category} Anime | MSAnime</title>
        <meta property="og:title" content={`${category} - MSAnime`} />
      </Helmet>

      <Heading>
        {category.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ")} Anime
      </Heading>

      {isLoading ? (
        <Loader className="h-60" />
      ) : items.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No anime found</p>
      ) : (
        <>
          <div className="flex flex-wrap justify-around items-start px-2">
            {items.map((item, i) => (
              <div key={item.id || i} className="flw-item">
                <Image data={{
                  id: item.id,
                  title: item.title?.english || item.title?.romaji || item.title,
                  poster: item.image || item.cover || item.poster,
                  type: item.type || item.format,
                  episodes: item.totalEpisodes || item.episodes,
                  rated: item.rating,
                }} />
              </div>
            ))}
          </div>
          {/* Pagination */}
          <div className="flex justify-center gap-3 my-8">
            {page > 1 && (
              <button
                onClick={() => setPage(p => p - 1)}
                className="px-5 py-2 glass border border-violet-500/20 rounded-xl hover:border-primary/50 transition-all text-sm"
              >
                ← Prev
              </button>
            )}
            <span className="px-4 py-2 bg-primary/20 text-primary rounded-xl text-sm font-semibold">
              Page {page}
            </span>
            {hasNext && (
              <button
                onClick={() => setPage(p => p + 1)}
                className="px-5 py-2 glass border border-violet-500/20 rounded-xl hover:border-primary/50 transition-all text-sm"
              >
                Next →
              </button>
            )}
          </div>
        </>
      )}
      <Footer />
    </div>
  );
};

export default ListPage;
