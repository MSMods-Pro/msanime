import { useFullUrl } from "../services/useApi";
import Loader from "../components/Loader";
import Heading from "../components/Heading";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";
import config from "../config/config";
import { Link } from "react-router-dom";

const DAYS = ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];

const SchedulePage = () => {
  const { data, isLoading } = useFullUrl(`${config.miruroBase}/schedule`);
  const schedule = data?.data || {};

  const today = DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];

  return (
    <div className="pt-20 pb-24 md:pb-4">
      <Helmet><title>Anime Schedule | MSAnime</title></Helmet>
      <Heading>Weekly Schedule 📅</Heading>
      {isLoading ? (
        <Loader className="h-60" />
      ) : (
        <div className="px-4 md:px-8 grid gap-6 pb-8">
          {DAYS.map((day) => {
            const animes = schedule[day] || [];
            return (
              <div key={day}>
                <h3 className={`text-base font-bold mb-3 capitalize flex items-center gap-2 ${day === today ? "text-primary" : "text-gray-300"}`}>
                  {day === today && <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                  {day}
                  {day === today && <span className="text-xs font-normal text-primary ml-1">(Today)</span>}
                </h3>
                {animes.length ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {animes.map((a, i) => (
                      <Link
                        key={i}
                        to={`/anime/${a.id}`}
                        className="glass border border-white/8 rounded-xl overflow-hidden hover:border-primary/30 transition-all group"
                      >
                        <img
                          src={a.image || a.poster}
                          alt={a.title?.english || a.title}
                          className="w-full aspect-[3/4] object-cover group-hover:opacity-80 transition-opacity"
                        />
                        <p className="p-2 text-xs font-medium line-clamp-2">
                          {a.title?.english || a.title?.romaji || a.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 text-sm">No schedule data</p>
                )}
              </div>
            );
          })}
        </div>
      )}
      <Footer />
    </div>
  );
};

export default SchedulePage;
