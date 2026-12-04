import { useState, useEffect } from "react";
import { getTrendingAll, getPopularMovies, getTopSeries } from "../../api/tmdbClient";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import MediaRow from "../../components/MediaRow/MedaiRow";
import "./MoviesHub.css";

export default function MoviesHub({ mode = "movies", onPlay }) {
  const [trending, setTrending] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topSeries, setTopSeries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.allSettled([
      getTrendingAll(),
      getPopularMovies(),
      getTopSeries(),
    ]).then(([trendRes, movieRes, seriesRes]) => {
      if (!active) return;
      if (trendRes.status === "fulfilled" && Array.isArray(trendRes.value)) {
        setTrending(trendRes.value);
      }
      if (movieRes.status === "fulfilled" && Array.isArray(movieRes.value)) {
        setPopularMovies(movieRes.value);
      }
      if (seriesRes.status === "fulfilled" && Array.isArray(seriesRes.value)) {
        setTopSeries(seriesRes.value);
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [mode]);

  const isTvMode = mode === "tv";
  const trendingMovies = trending.filter((item) => item.mediaType === "movie");
  const trendingSeries = trending.filter((item) => item.mediaType === "tv");
  const featured = isTvMode
    ? trendingSeries[0] || topSeries[0] || null
    : trendingMovies[0] || popularMovies[0] || null;

  return (
    <div className="movies-hub">
      <HeroBanner item={featured} onPlay={onPlay} />

      <div className="movies-hub-rows">
        {isTvMode ? (
          <>
            <MediaRow
              title="Trending TV Shows"
              items={trendingSeries}
              loading={loading}
              onPlay={onPlay}
            />
            <MediaRow
              title="Top Rated Series"
              items={topSeries}
              loading={loading}
              onPlay={onPlay}
            />
          </>
        ) : (
          <>
            <MediaRow
              title="Trending Movies"
              items={trendingMovies}
              loading={loading}
              onPlay={onPlay}
            />
            <MediaRow
              title="Popular Blockbusters"
              items={popularMovies}
              loading={loading}
              onPlay={onPlay}
            />
          </>
        )}
      </div>
    </div>
  );
}