import { useWatchList } from "../../context/WatchList";

export default function MediaCard({item}){

    const {toggleMyList, isInMyList} = useWatchList()
    const saved = isInMyList(item.id)
    const details = `/details/${item.source}/${item.mediaType}/${item.rawId}`

    return(
        <section className="hero-banner">
            <div className="hero-banner-overlay">
                <div className="hero-banner-content">
                    <div className="hero-banner-meta">
                        <span className={`badge-source badge-source-${item.source}`}>
                            {item.source === "netflix" ? "Netflix" : "Crunchyroll"}
                        </span>
                        <span className="hero-banner-rating">{item.rating}</span>
                        <span className="hero-banner-year">{item.year}</span>
                    </div>
                </div>
            </div>
        </section>
    )
}