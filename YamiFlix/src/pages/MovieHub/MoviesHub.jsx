import { useEffect, useState } from "react";
import { getPopularMovies, getTopSeries } from "../../api/tmdbClient";
import MediaCard from "../../components/MediaCard/Mediacard";
import "./MoviesHub.css"

export default function MoviesHub({type = "media", onPlay}){

    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)

    const isMovie = type === "movie"
    const pageTitle = isMovie ? "Popular Movies" : "Top Rated Tv Series"

    useEffect(() =>{
        let active = true
        setLoading(true)

        const fetcher = isMovie ? getPopularMovies : getTopSeries

        fetcher().then((data) =>{
            if(active) setItems(Array.isArray(data)? data : [])
        })
        .catch((error) => {
            //console.error("MovieHub fetch error", error)
            if(active) setItems([])
        })
        .finally(() => {
            if (active) setLoading(false);
        })

        return () => {
            active: false
        }
    }, [isMovie])

    return(
        <div className="movies-hub">
            <div className="movies-hub-header">
                <h1 className="movies-hub-title">{pageTitle}</h1>
                <p className="movies-hub-subtitles">
                    {isMovie
                        ? "Blockbuster films powered by TMDB"
                        : "Critically acclaimed series powered by TMDB"}
                </p>
            </div>

            <div className="movies-hub-grid">
                {loading ? Array.from({length : 20}).map((_, idx) => (
                    <div key={idx} className="movies-hub-skeleten" />
                )) : items.map((item) => (
                    <MediaCard key={item.id} item={item} onPlay={onPlay}/>
                ))}
            </div>
        </div>
    )
}