import { Link } from "react-router"
import { Check, Info, Play, Plus } from "lucide-react";
import { useWatchList } from "../../context/WatchList";
import "./HeroBanner.css"

export default function HeroBanner({item, onPlay}){

    const {toggleMyList, isInMyList} = useWatchList()
    if(!item){
        return <section className="hero-banner hero-banner-skeleton" />
    }

    const saved = isInMyList(item.id)
    const detailsPath = `/details/${item.source}/${item.mediaType}/${item.rawId}`

    return(
        <section className="hero-banner" style={{backgroundImage : item.banner ? `url(${item.banner})` : "none"}}>
            <div className="hero-banner-overlay">
                <div className="hero-banner-content">
                    <div className="hero-banner-meta">
                        <span className={`badge-source badge-source-${item.source}`}>
                            {item.source === "netflix" ? "Netflix" : "Crunchyroll"}
                        </span>
                        <span className="hero-banner-rating">{item.rating}</span>
                        <span className="hero-banner-year">{item.year}</span>
                    </div>
                    <h1 className="hero-banner-title">{item.title}</h1>
                    <p className="hero-banner-synopsis">{item.synopsis}</p>
                    <div className="hero-banner-action">
                        <button type="button" className="btn btn-play" onClick={() => onPlay(item)}>
                            <Play size={18} fill="currentColor"/>
                            Play Trailer
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => toggleMyList(item)}
                            >
                            {saved ? <Check size={18} /> : <Plus size={18} />}
                            {saved ? "In My List" : "My List"}
                        </button>

                        <Link to={detailsPath} className="btn btn-secondary">
                            <Info size={18}/>
                            Details
                        </Link>
                    </div>
                </div>
            </div>
        </section>
        
    )
}