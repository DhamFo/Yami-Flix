import { useState, useEffect } from "react";
import {
  getTopAnime,
  getSeasonalAnime,
  getPopularAnimeAllTime,
} from "../../api/aniListClient";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import MediaRow from "../../components/MediaRow/MedaiRow";
import "./AnimeHub.css";

export default function AnimeHub({ onPlay }) {
  const [airingAnime, setAiringAnime] = useState([]);
  const [trendingAnime, setTrendingAnime] = useState([]);
  const [topRatedAnime, setTopRatedAnime] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.allSettled([
      getTopAnime(),
      getSeasonalAnime(),
      getPopularAnimeAllTime(),
    ]).then(([airingRes, trendRes, topRes]) => {
      if (!active) return;
      if (airingRes.status === "fulfilled" && Array.isArray(airingRes.value)) {
        setAiringAnime(airingRes.value);
      }
      if (trendRes.status === "fulfilled" && Array.isArray(trendRes.value)) {
        setTrendingAnime(trendRes.value);
      }
      if (topRes.status === "fulfilled" && Array.isArray(topRes.value)) {
        setTopRatedAnime(topRes.value);
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  const featured = trendingAnime[0] || airingAnime[0] || null;

  return (
    <div className="anime-hub">
      <HeroBanner item={featured} onPlay={onPlay} />

      <div className="anime-hub-rows">
        <MediaRow
          title="Top Airing Simulcasts"
          items={airingAnime}
          loading={loading}
          onPlay={onPlay}
        />
        <MediaRow
          title="Trending Anime Right Now"
          items={trendingAnime}
          loading={loading}
          onPlay={onPlay}
        />
        <MediaRow
          title="Highest Rated Anime of All Time"
          items={topRatedAnime}
          loading={loading}
          onPlay={onPlay}
        />
      </div>
    </div>
  );
}