import { useState } from "react";
import { useParams } from "react-router-dom";
import { useApi } from "../services/useApi";
import Loader from "../components/Loader";
import PageNotFound from "./PageNotFound";
import Image from "../components/Image";
import Heading from "../components/Heading";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";

// Map URL category → miruro endpoint
const EP_MAP = {
  "top-airing":        "/popular",
  "most-popular":      "/popular",
  "most-favorite":     "/popular",
  "completed":         "/recent",
  "recently-added":    "/recent",
  "recently-updated":  "/recent",
  "top-upcoming":      "/upcoming",
  "subbed-anime":      "/popular",
  "dubbed-anime":      "/popular",
  "movie":             "/popular",
  "tv":                "/popular",
  "ova":               "/popular",
  "ona":               "/popular",
  "special":           "/popular",
  "genre":             "/popular",
};

const prettify = (str) =>
  str.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");

const ListPage = () => {
  const { category, query } = useParams();
  const [page, setPage] = useState(1);

  const ep = EP_MAP[category];
  if (!ep) return <PageNotFound />;

  const { data, isLoading, isError } = useApi(`${ep}?page=${page}&perPage=24`);

  const raw     = data?.data || data || {};
  const items   = raw?.results || (Array.isArray(raw) ? raw : []);
  const hasNext = raw?.hasNextPage || false;

  if (isError) return <PageNotFound />;

  return (
    <div className="list-page pt-20 pb-24 md:pb-4">
      <Helmet>
        <title>{prettify(category)} | MSAnime</title>
      </Helmet>
      <Heading>{prettify(category)} Anime</Heading>

      {isLoading ? (
        <Loader className="h-60" />
      ) : items.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No anime found</p>
      ) : (
        <>
          <div className="flex flex-wrap justify-around items-start px-2">
            {items.map((item, i) => (
              <div key={item.id || i} className="flw-item"><Image data={item} /></div>
            ))}
          </div>
          <div className="flex justify-center gap-3 my-8">
            {page > 1 && (
              <button onClick={() => setPage(p => p - 1)}
                className="px-5 py-2 glass border border-violet-500/20 rounded-xl hover:border-primary/50 text-sm transition-all">
                ← Prev
              </button>
            )}
            <span className="px-4 py-2 bg-primary/20 text-primary rounded-xl text-sm font-semibold">Page {page}</span>
            {hasNext && (
              <button onClick={() => setPage(p => p + 1)}
                className="px-5 py-2 glass border border-violet-500/20 rounded-xl hover:border-primary/50 text-sm transition-all">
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
