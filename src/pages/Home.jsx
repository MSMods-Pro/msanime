import { useEffect } from "react";
import Loader from "../components/Loader";
import { useApi } from "../services/useApi";
import HeroBanner from "../components/HeroBanner";
import TrendingLayout from "../layouts/TrendingLayout";
import DynamicLayout from "../layouts/DynamicLayout";
import MainLayout from "../layouts/MainLayout";
import GenresLayout from "../layouts/GenresLayout";
import Top10Layout from "../layouts/Top10Layout";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";
import useGenresStore from "../store/genresStore";
import useTopTenStore from "../store/toptenStore";
import { motion } from "framer-motion";

// Safely get array from nested paths
const getArr = (obj, ...paths) => {
  for (const path of paths) {
    const parts = path.split(".");
    let val = obj;
    for (const p of parts) val = val?.[p];
    if (Array.isArray(val) && val.length > 0) return val;
  }
  return [];
};

const Home = () => {
  const { data, isLoading, isError, refetch } = useApi("/home");
  const setGenres = useGenresStore((s) => s.setGenres);
  const setTopTen = useTopTenStore((s) => s.setTopTen);

  // Populate genres and top10 stores from home data
  useEffect(() => {
    if (!data) return;
    const genres = getArr(data, "genres", "data.genres");
    if (genres.length) setGenres(genres);

    const top10 = data?.top10 || data?.data?.top10 || {};
    if (Object.keys(top10).length) setTopTen(top10);
  }, [data]);

  const d = data?.data || data || {};

  // Try many possible field names miruro API might return
  const spotlight   = getArr(d, "spotlightAnimes", "spotlight", "hero", "featured");
  const trending    = getArr(d, "trendingAnimes", "trending");
  const topAiring   = getArr(d, "topAiringAnimes", "topAiring", "airing");
  const popular     = getArr(d, "mostPopularAnimes", "popular", "popularAnimes");
  const favorite    = getArr(d, "mostFavoriteAnimes", "mostFavorite", "favorite");
  const completed   = getArr(d, "latestCompletedAnimes", "latestCompleted", "completed");
  const latestEp    = getArr(d, "latestEpisodeAnimes", "latestEpisode", "recentEpisodes", "recent");
  const topUpcoming = getArr(d, "topUpcomingAnimes", "topUpcoming", "upcoming");

  if (isError) return (
    <div className="flex flex-col justify-center items-center h-dvh gap-4">
      <div className="text-5xl">😔</div>
      <p className="text-gray-400">Content load nahi hua</p>
      <button onClick={() => refetch()}
        className="px-6 py-2 bg-primary/20 border border-primary/40 text-primary rounded-xl hover:bg-primary/30 transition-all text-sm">
        Retry
      </button>
    </div>
  );

  return (
    <div className="relative pb-20 md:pb-0">
      <Helmet>
        <title>MSAnime | Watch Anime Online Free in HD</title>
        <meta name="description" content="MSAnime - Stream anime free in HD with SUB and DUB." />
        <meta name="theme-color" content="#a855f7" />
      </Helmet>

      {isLoading ? <Loader className="h-dvh" /> : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          {/* Hero */}
          {spotlight.length > 0 && <HeroBanner slides={spotlight} />}

          <div className="xl:mx-10">
            {/* Trending row */}
            {trending.length > 0 && <TrendingLayout data={trending} />}

            {/* Dynamic 4-col section */}
            {(topAiring.length > 0 || popular.length > 0 || favorite.length > 0 || completed.length > 0) && (
              <div className="grid mx-2 grid-cols-12 gap-4 my-5">
                {topAiring.length   > 0 && <DynamicLayout title="Top Airing"       endpoint="top-airing"    data={topAiring} />}
                {popular.length     > 0 && <DynamicLayout title="Popular"          endpoint="most-popular"  data={popular} />}
                {favorite.length    > 0 && <DynamicLayout title="Most Favorite"    endpoint="most-favorite" data={favorite} />}
                {completed.length   > 0 && <DynamicLayout title="Latest Completed" endpoint="completed"     data={completed} />}
              </div>
            )}

            {/* Main + sidebar */}
            <div className="row grid my-10 gap-2 justify-center grid-cols-12 sm:mx-2">
              <div className="left col-span-12 xl:col-span-9">
                {latestEp.length    > 0 && <MainLayout title="Latest Episodes" endpoint="recently-updated" data={latestEp} />}
                {topUpcoming.length > 0 && <MainLayout title="Top Upcoming"    endpoint="top-upcoming"     data={topUpcoming} />}
              </div>
              <div className="right col-span-12 xl:col-span-3">
                <GenresLayout />
                <Top10Layout />
              </div>
            </div>

            {/* Debug info - only in dev */}
            {import.meta.env.DEV && Object.keys(d).length === 0 && (
              <div className="mx-4 my-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
                ⚠️ Home API response empty — check API endpoint
              </div>
            )}

            <Footer />
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Home;
