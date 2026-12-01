import { Link } from "react-router";
import { useWatchList } from "../../context/WatchList";

export default function MediaCard({item}){

    const {toggleMyList, isInMyList} = useWatchList()
    const saved = isInMyList(item.id)
    const details = `/details/${item.source}/${item.mediaType}/${item.rawId}`

    return(
        <Link to={details} className="meadia-card">
            <div className="media-card-poster-wrap"></div>
        </Link>
    )
}