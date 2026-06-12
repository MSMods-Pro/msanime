import Loader from "../components/Loader";
import { useFullUrl } from "../services/useApi";
import HeroBanner from "../components/HeroBanner";
import TrendingLayout from "../layouts/TrendingLayout";
import DynamicLayout from "../layouts/DynamicLayout";
import MainLayout from "../layouts/MainLayout";
import GenresLayout from "../layouts/GenresLayout";
import Top10Layout from "../layouts/Top10Layout";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";
import config from "../config/config";
import { motion } from "framer-motion";

const Home = () => {
  // Using miruro /home endpoint
  const { data, isLoading, isError } = useFullUrl(`${config.miruroBase}/home`);
  const homeData = data?.data || data;

  if (isError) {
    return (
      <div className="flex flex-col justify-center items-center h-[100dvh] gap-4">
        <div className="text-6xl">😔</div>
        <h2 className="text-xl font-semibold text-gray-300">Failed to load content</h2>
        <p className="text-gray-500 text-sm">Please try again later</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-2 px-6 py-2 bg-primary/20 border border-primary/40 text-primary rounded-xl hover:bg-primary/30 transition-all"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="relative pb-20 md:pb-0">
      <Helmet>
        <title>MSAnime | Watch Anime Online Free in HD</title>
        <meta
          name="description"
          content="MSAnime - Watch anime online free with SUB and DUB in stunning HD quality. Stream thousands of anime series and movies."
        />
        <meta property="og:title" content="MSAnime - Free Anime Streaming" />
        <meta name="theme-color" content="#a855f7" />
      </Helmet>

      {isLoading ? (
        <Loader className="h-[100dvh]" />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Spotlight/Hero Banner */}
          <HeroBanner slides={homeData?.spotlight || homeData?.hero || []} />

          <div className="xl:mx-10">
            {/* Trending */}
            {homeData?.trending && (
              <TrendingLayout data={homeData.trending} />
            )}

            {/* Dynamic sections row */}
            <div className="grid mx-2 grid-cols-12 gap-4 my-5">
              {homeData?.topAiring && (
                <DynamicLayout title="Top Airing" endpoint="top-airing" data={homeData.topAiring} />
              )}
              {homeData?.popular && (
                <DynamicLayout title="Popular" endpoint="most-popular" data={homeData.popular} />
              )}
              {homeData?.mostFavorite && (
                <DynamicLayout title="Most Favorite" endpoint="most-favorite" data={homeData.mostFavorite} />
              )}
              {homeData?.latestCompleted && (
                <DynamicLayout title="Latest Completed" endpoint="completed" data={homeData.latestCompleted} />
              )}
            </div>

            {/* Main content + sidebar */}
            <div className="row grid my-10 gap-2 justify-center grid-cols-12 sm:mx-2">
              <div className="left col-span-12 xl:col-span-9">
                {homeData?.latestEpisode && (
                  <MainLayout title="Latest Episodes" endpoint="recently-updated" data={homeData.latestEpisode} />
                )}
                {homeData?.recentEpisodes && (
                  <MainLayout title="Recent Episodes" endpoint="recently-updated" data={homeData.recentEpisodes} />
                )}
                {homeData?.newAdded && (
                  <MainLayout title="New Added" endpoint="recently-added" data={homeData.newAdded} />
                )}
                {homeData?.topUpcoming && (
                  <MainLayout title="Top Upcoming" endpoint="top-upcoming" data={homeData.topUpcoming} />
                )}
                {homeData?.upcoming && (
                  <MainLayout title="Upcoming" endpoint="top-upcoming" data={homeData.upcoming} />
                )}
              </div>
              <div className="right col-span-12 xl:col-span-3">
                <GenresLayout />
                <Top10Layout />
              </div>
            </div>

            <Footer />
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Home;
