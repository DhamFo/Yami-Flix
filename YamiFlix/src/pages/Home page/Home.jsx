import { useEffect, useState } from "react";
import {getTrendingAll , getPopularMovies} from "../../api/tmdbClient"
import { getTopAnime, getSeasonalAnime } from "../../api/aniListClient";
import HeroBanner from "../../components/HeroBanner/HeroBanner"
import MediaRow from "../../components/MediaRow/MedaiRow"
import { useWatchList } from "../../context/WatchList";
import "./Home.css"


export default function Home({onPlay}){
    const {platformMode, continueWatching} = useWatchList()
    const [trending, setTrending] = useState([])
    const [movies, setMovies] = useState([])
    const [topAnime, setTopAnime] = useState([])
    const [seasonalAnime, setSeasonalAnime] = useState([])
    const [loadingTmdb, setLoadingTmdb] = useState(true)
    const [loadingAnime, setLoadingAnime] = useState(true)


    useEffect(() => {

      let active = true
    
      Promise.allSettled([getTrendingAll(), getPopularMovies()]).then(
        ([trendRes, movieRes]) =>{
          console.log("TMDB results:", trendRes, movieRes);
          if(!active) return

          if(trendRes.status === "fulfilled") setTrending(trendRes.value)
          if(movieRes.status === "fulfilled") setMovies(movieRes.value)
          setLoadingTmdb(false)
        }
      )

      Promise.allSettled([getTopAnime(), getSeasonalAnime()]).then(

        ([animeRes, seasonRes]) =>{
          console.log("AniList results:", animeRes, seasonRes);
          if(!active) return

          if(animeRes.status === "fulfilled") setTopAnime(animeRes.value)
          if(seasonRes.status === "fulfilled") setSeasonalAnime(seasonRes.value)
          setLoadingAnime(false)
        }
      )

      return () => {
        active = false
      }
    }, [])

    const currentMode = (platformMode || "all").toLowerCase();
    const showNetflix = currentMode === "all" || currentMode === "netflix";
    const showCrunchyroll = currentMode === "all" || currentMode === "crunchyroll";

    const safeTrending = Array.isArray(trending) ? trending : [];
    const safeTopAnime = Array.isArray(topAnime) ? topAnime : [];

    const heroPool =
          currentMode === "crunchyroll"
            ? safeTopAnime
            : currentMode === "netflix"
            ? safeTrending
            : [...safeTrending.slice(0, 4), ...safeTopAnime.slice(0, 4)];
    
    const isHeroLoading =
      currentMode === "crunchyroll"
        ? loadingAnime
        : currentMode === "netflix"
        ? loadingTmdb
        : loadingTmdb || loadingAnime;

    const featured = isHeroLoading ? null : heroPool[0] || null

    return(
      <div className="home-page">
          <HeroBanner item={featured} onPlay={onPlay}/>

          <div className="home-page-rows">
              {continueWatching.length > 0 && (
                  <MediaRow title="Continue Watching" items={continueWatching} onPlay={onPlay}/>
              )}

              {showNetflix && (
              <MediaRow
                  title="Trending Movies & Series"
                  items={trending}
                  loading={loadingTmdb}
                  onPlay={onPlay}
              />
              )}

              {showCrunchyroll && (
              <MediaRow
                  title="Top Airing Anime"
                  items={safeTopAnime}
                  loading={loadingAnime}
                  onPlay={onPlay}
              />
              )}
              {showNetflix && (
              <MediaRow
                title="Popular Blockbusters"
                items={movies}
                loading={loadingTmdb}
                onPlay={onPlay}
              />
            )}

            {showCrunchyroll && (
              <MediaRow
                title="Simulcast & Seasonal Anime"
                items={seasonalAnime}
                loading={loadingAnime}
                onPlay={onPlay}
              />
            )}
          </div>
      </div>
    )

}