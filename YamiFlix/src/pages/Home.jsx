import { useEffect, useState } from "react";
import {getTrendingAll , getPopularMovies} from "../api/tmdbClient"
import { getTopAime, getSeasonalAime } from "../api/jikanClient";
import HeroBanner from "../components/HeroBanner/HeroBanner"
import MediaRow from "../components/MediaRow/MedaiRow"
import { useWatchList } from "../context/WatchList";
import "./Home.css"


export default function Home({onPlay}){
    const {platformMode, continueWatching} = useWatchList()
    const [trending, setTrending] = useState([])
    const [movies, setMovies] = useState([])
    const [topAnime, setTopAnime] = useState([])
    const [seasonalAnime, setSeasonalAnime] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
      let active = true
      async function loadHomeData() {
        setLoading(true)

        const [trendRes, movieRes, animeRes, seasonRes] = await Promise.allSettled([
          getTrendingAll(),
          getPopularMovies(),
          getTopAime(),
          getSeasonalAime()
        ])

        if(!active) return

        if(trendRes.status = "fulfilled") setTrending(trendRes)
        if(movieRes.status = "fulfilled") setTrending(movieRes)
        if(animeRes.status = "fulfilled") setTrending(animeRes)
        if(seasonRes.status = "fulfilled") setTrending(seasonRes)
        setLoading(false)
      }

      loadHomeData()
      return () => {
        active : false
      }
    }, [])

    const showNetflix = platformMode === "all" || platformMode === "netflix"
    const showCrunchyroll = platformMode === "all" || platformMode === "crunchyroll"

    const heroPool = platformMode === "crunchyroll" ? topAnime : 
                    platformMode === "netflix" ? trending : 
                    [...trending.slice(0,4), ...topAnime.slice(0, 4)]
    
    const featured = heroPool[0] || null

    return(
      <div className="home-page">
          <HeroBanner item={featured} onPLay={onPlay}/>
          <div className="home-page-row">
              {continueWatching.lenght > 0 && (
                  <MediaRow title="Continue Watching" item={continueWatching} onPlay={onPlay}/>
              )}

              {showNetflix && (
              <MediaRow
                  title="Trending Movies & Series"
                  items={trending}
                  loading={loading}
                  onPlay={onPlay}
              />
              )}

              {/* {showCrunchyroll && (
              <MediaRow
                  title="Top Airing Anime"
                  items={trending}
                  loading={loading}
                  onPlay={onPlay}
              />
              )} */}
              {showNetflix && (
              <MediaRow
                title="Popular Blockbusters"
                items={movies}
                loading={loading}
                onPlay={onPlay}
              />
            )}

            {/* {showCrunchyroll && (
              <MediaRow
                title="Simulcast & Seasonal Anime"
                items={seasonalAnime}
                loading={loading}
                onPlay={onPlay}
              />
            )} */}
          </div>
      </div>
    )

}