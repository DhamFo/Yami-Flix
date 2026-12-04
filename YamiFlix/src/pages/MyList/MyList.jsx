import { useState } from "react";
import {Bookmark } from "lucide-react"
import { useWatchList } from "../../context/WatchList";
import MediaCard from "../../components/MediaCard/Mediacard";
import "./MyList.css"

export default function MyList({onPlay}){

    const {myList} = useWatchList()
    const [filter, setFilter] = useState("all")

    const safeList = Array.isArray(myList) ? myList: []

    const filteredList =
        filter === "netflix"
        ? safeList.filter((item) => item.source === "netflix")
        : filter === "crunchyroll"
        ? safeList.filter((item) => item.source === "crunchyroll")
        : safeList;

    return(
        <div className="mylist-page">
            <div className="mylist-page__header">
                <div>
                    <h1 className="mylist-page__title">
                        <Bookmark size={26} /> My Watchlist
                    </h1>
                    <p className="mylist-page__subtitle">
                        {safeList.length} saved {safeList.length === 1 ? "title" : "titles"}
                    </p>
                </div>

                <div className="mylist-page__filters">
                    {[
                        { id: "all", label: "All" },
                        { id: "netflix", label: "Netflix" },
                        { id: "crunchyroll", label: "Crunchyroll" },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            className={`mylist-page__filter-btn ${
                                filter === tab.id ? "mylist-page__filter-btn--active" : ""
                            }`}
                            onClick={() => setFilter(tab.id)}
                            >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {filteredList.length === 0 ? (
                <div className="mylist-page__empty">
                Your watchlist is empty for this filter. Click the <strong>+</strong>{" "}
                icon on any movie, series, or anime to save it here.
                </div>
            ) : (
                <div className="mylist-page__grid">
                {filteredList.map((item) => (
                    <MediaCard key={item.id} item={item} onPlay={onPlay} />
                ))}
                </div>
            )}
        </div>
    )
}