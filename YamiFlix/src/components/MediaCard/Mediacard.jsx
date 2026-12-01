import { Link } from "react-router";
import { useWatchList } from "../../context/WatchList";
import { Check, Play, Plus } from "lucide-react";
import "./MediaCard.css"
import "../../index.css"

export default function MediaCard({item, onPlay}){

    const {toggleMyList, isInMyList} = useWatchList()
    const saved = isInMyList(item.id)
    const details = `/details/${item.source}/${item.mediaType}/${item.rawId}`

    function handleBookmark(e){
        e.preventDefault()
        e.stopPropagation()
        toggleMyList(item)
    }

    function handleQuickPlay(e){
        e.preventDefault()
        e.stopPropagation() 
        if (onPlay) onPlay(item)
    }
    return(
        <Link to={details} className="meadia-card">
            <div className="media-card-poster-wrap">
                <img src={item.poster} alt={item.title} loading="lazy"/>
                <span className={`media-card-badge badge-source badge-source-${item.source}`}> {item.source === "netflix" ? "N" : "CR"}</span>
                <span className="media-card-rating">{item.rating}</span>

                <div className="media-card-hover">
                    {onPlay && 
                    (<button 
                        type="button"
                        className="media-card-icon-btn media-card-icon-btn-play"
                        onClick={handleQuickPlay}
                        aria-label={`Play ${item.title} trailer`}
                    >
                        <Play size={16} fill="curretColor" />
                    </button>)}
                    <button
                        type="button"
                        className="media-card-icon-btn"
                        onClick={handleBookmark}
                        aria-label={saved ? "Remove From My List" : "Save to My List"}
                    >{saved ? <Check size={16} /> : <Plus size={16}/>}
                    </button>
                </div>
            </div>
            <div className="media-card-info">
                <h3 className="media-card-info-name">{item.title}</h3>
                <span className="media-card-info-year">{item.year}</span>
            </div>
        </Link>
    )
}