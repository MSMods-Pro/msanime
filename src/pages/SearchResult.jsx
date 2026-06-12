import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Loader from "../components/Loader";
import Heading from "../components/Heading";
import Image from "../components/Image";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";
import { useFullUrl } from "../services/useApi";
import config from "../config/config";
import { FaSearch } from "react-icons/fa";

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("q") || searchParams.get("keyword") || "";
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useFullUrl(
    keyword ? `${config.miruroBase}/search?query=${encodeURIComponent(keyword)}&page=${page}` : null
  );

  const results = data?.data?.results || data?.data || data?.results || [];
  const hasNextPage = data?.data?.hasNextPage || false;

  if (isError) {
    return (
      <div className="flex justify-center items-center h-dvh flex-col gap-3">
        <FaSearch size={40} className="text-gray-600" />
        <h1 className="text-gray-400">No results found for "{keyword}"</h1>
      </div>
    );
  }

  return (
    <div className="list-page pt-20 pb-24 md:pb-4">
      <Helmet>
        <title>Search: {keyword} | MSAnime</title>
        <meta property="og:title" content={`Search: ${keyword} - MSAnime`} />
      </Helmet>

      {isLoading ? (
        <Loader className="h-[100dvh]" />
      ) : (
        <>
          <Heading>
            Search results for "{keyword}"
            <span className="text-sm text-gray-400 font-normal ml-3">
              {results.length} found
            </span>
          </Heading>
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <FaSearch size={50} className="text-gray-700" />
              <p className="text-gray-400 text-lg">No anime found for "{keyword}"</p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap justify-around items-start px-2">
                {results.map((item, idx) => (
                  <div key={(item.id || idx)} className="flw-item">
                    <Image data={normalizeAnime(item)} />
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
                {hasNextPage && (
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
        </>
      )}
    </div>
  );
};

// Normalize different API response formats
function normalizeAnime(item) {
  return {
    id: item.id,
    title: item.title?.english || item.title?.romaji || item.title || item.name,
    poster: item.image || item.poster || item.coverImage || item.cover,
    type: item.type || item.format,
    episodes: item.episodes || item.totalEpisodes,
    duration: item.duration,
    rated: item.rating,
  };
}

export default SearchResult;
