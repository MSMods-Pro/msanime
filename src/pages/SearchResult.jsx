import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import Heading from "../components/Heading";
import Image from "../components/Image";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";
import { useApi } from "../services/useApi";
import { FaSearch } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("q") || searchParams.get("keyword") || "";
  const [page, setPage] = useState(1);
  const [inputVal, setInputVal] = useState(keyword);
  const navigate = useNavigate();

  const { data, isLoading } = useApi(
    keyword ? `/search?query=${encodeURIComponent(keyword)}&page=${page}` : null
  );

  // miruro search: { results: [], hasNextPage, currentPage }
  const raw      = data?.data || data || {};
  const results  = raw?.results || (Array.isArray(raw) ? raw : []);
  const hasNext  = raw?.hasNextPage || false;

  const handleSearch = (e) => {
    e?.preventDefault();
    if (inputVal.trim()) {
      setPage(1);
      navigate(`/search?q=${encodeURIComponent(inputVal.trim())}`);
    }
  };

  return (
    <div className="list-page pt-20 pb-24 md:pb-4">
      <Helmet>
        <title>Search: {keyword} | MSAnime</title>
      </Helmet>

      {/* Search bar at top */}
      <form onSubmit={handleSearch} className="mx-4 md:mx-8 mb-6 flex gap-2">
        <div className="flex-1 flex items-center glass border border-violet-500/20 rounded-2xl overflow-hidden focus-within:border-primary/50 transition-all">
          <FaSearch className="text-gray-500 ml-4 flex-shrink-0" size={14} />
          <input
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Search anime..."
            className="flex-1 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-gray-600"
          />
          {inputVal && (
            <button type="button" onClick={() => setInputVal("")} className="mr-3 text-gray-400 hover:text-white">
              <FaXmark size={14} />
            </button>
          )}
        </div>
        <button type="submit"
          className="px-5 py-3 bg-primary text-black font-bold rounded-2xl hover:opacity-90 transition-all text-sm">
          Search
        </button>
      </form>

      {keyword && (
        <Heading>
          "{keyword}"
          <span className="text-sm text-gray-400 font-normal ml-2">{!isLoading && `${results.length} results`}</span>
        </Heading>
      )}

      {isLoading ? (
        <Loader className="h-60" />
      ) : results.length === 0 && keyword ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <FaSearch size={45} className="text-gray-700" />
          <p className="text-gray-400">No anime found for "{keyword}"</p>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap justify-around items-start px-2">
            {results.map((item, idx) => (
              <div key={item.id || idx} className="flw-item">
                <Image data={normalizeAnime(item)} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {results.length > 0 && (
            <div className="flex justify-center gap-3 my-8">
              {page > 1 && (
                <button onClick={() => setPage(p => p - 1)}
                  className="px-5 py-2 glass border border-violet-500/20 rounded-xl hover:border-primary/50 transition-all text-sm">
                  ← Prev
                </button>
              )}
              <span className="px-4 py-2 bg-primary/20 text-primary rounded-xl text-sm font-semibold">
                Page {page}
              </span>
              {hasNext && (
                <button onClick={() => setPage(p => p + 1)}
                  className="px-5 py-2 glass border border-violet-500/20 rounded-xl hover:border-primary/50 transition-all text-sm">
                  Next →
                </button>
              )}
            </div>
          )}
        </>
      )}

      {!keyword && (
        <div className="flex flex-col items-center justify-center py-24 gap-3 text-gray-500">
          <FaSearch size={40} className="text-gray-700" />
          <p>Type something to search anime</p>
        </div>
      )}

      <Footer />
    </div>
  );
};

const normalizeAnime = (item) => ({
  id:       item.id,
  title:    item.title?.english || item.title?.romaji || item.title || item.name,
  image:    item.image || item.poster || item.coverImage || item.cover,
  poster:   item.image || item.poster || item.coverImage || item.cover,
  type:     item.type || item.format,
  episodes: item.totalEpisodes || item.episodes,
  rating:   item.rating,
});

export default SearchResult;
