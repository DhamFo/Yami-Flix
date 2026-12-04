import { useEffect, useState } from "react";
import MediaCard from "../../components/MediaCard/Mediacard";
import { getPopularAnimeAllTime } from "../../api/aniListClient";
import "./AnimeHub.css"

export default function AnimeHub({onPlay}){

    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)

    const pageTitle = "Popular Anime"

    useEffect(() =>{
        let active = true
        setLoading(true)

        const fetcher  = getPopularAnimeAllTime

        fetcher().then((data) =>{
            if(active) setItems(Array.isArray(data) ? data : [])
        }).catch((err) => {
            if(active) setItems([])
        }).finally(() =>{
            if(active) setLoading(false)
        })

        return( () =>{
                active: false
            }
        )
    },[])
    return(
        <div className="anime-hub">
            <div className="anime-hub-header">
                <h1 className="anime-hub-title">{pageTitle}</h1>
                <p className="anime-hub-subtitles">Blockbuster Animes powered by AniList</p>
            </div>

            <div className="anime-hub-grid">
                {loading ? Array.from({length: 20}).map((_, idx) => {
                    <div key={idx} className="anime-hub-skeleton"></div>
                }) : items.map((item) => (
                    <MediaCard  key={item.id} item={item} onPlay={onPlay}/>
                ))}
            </div>
        </div>
    )
}