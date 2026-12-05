import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import {useDebounce} from "../../hooks/useDebounce"
import { searchTmdb } from "../../api/tmdbClient";
import { searchAnime } from "../../api/aniListClient";

export default function Search({onPlay}){

    const [searchParams, setSearchParams] = useSearchParams()
    const initialQuery = searchParams.get("q") || ""
    const [query, setQuery] = useState(initialQuery)
    const [activeFilter, setActiveFilter] = useState("all")
    const [tmdbRes, setTmdbRes] = useState([])
    const [animeRes, setAnimeRes] = useState([])
    const [loading, setLoading] = useState(false)
    const debounceQuery = useDebounce(query, 400)

    useEffect(() => {
        const paramQ = searchParams.get("q") || ""
        if(paramQ !== query){
            setQuery(paramQ)
        }
    },[searchParams])   

    useEffect(() => {
        const trimmed = debounceQuery.trim()

        if(!trimmed){
            setTmdbRes([])
            setAnimeRes([])
            setLoading(false)
            return
        }

        let active = true
        setLoading(true)

        Promise.allSettled([searchTmdb(trimmed), searchAnime(trimmed)]).then(
            ([tmdbRes, animeRes]) => {
                if (!active) return;
                setTmdbRes(
                tmdbRes.status === "fulfilled" && Array.isArray(tmdbRes.value)
                    ? tmdbRes.value
                    : []
                );

                setLoading(false)
            }
        )
        return() =>{
            active: false
        }
    }, [debounceQuery])

    const handleInputChange = (e) => {
        const nextValue = e.target.value;
        setQuery(nextValue);
        if (nextValue.trim()) {
        setSearchParams({ q: nextValue }, { replace: true });
        } else {
        setSearchParams({}, { replace: true });
        }
    };

    const combinedResults =
        activeFilter === "netflix"
        ? tmdbResults
        : activeFilter === "crunchyroll"
        ? animeResults
        : [...tmdbResults, ...animeResults];

    return(
        <div className="search-page">
            <div className="search-page__header">
                <div className="search-page__input-wrap">
                    <SearchIcon size={20} className="search-page__input-icon" />
                    <input
                        type="text"
                        className="search-page__input"
                        placeholder="Search movies, TV shows, or anime..."
                        value={query}
                        onChange={handleInputChange}
                        autoFocus
                    />
                </div>

                <div className="search-page__filters">
                    {[
                        { id: "all", label: `All (${tmdbResults.length + animeResults.length})` },
                        { id: "netflix", label: `Movies & TV (${tmdbResults.length})` },
                        { id: "crunchyroll", label: `Anime (${animeResults.length})` },
                    ].map((tab) => (
                        <button
                        key={tab.id}
                        type="button"
                        className={`search-page__filter-btn ${
                            activeFilter === tab.id ? "search-page__filter-btn--active" : ""
                        }`}
                        onClick={() => setActiveFilter(tab.id)}
                        >
                        {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {!debouncedQuery.trim() ? (
                <div className="search-page__empty">
                    Type a title above to search across TMDB and AniList simultaneously.
                </div>
            ) : loading ? (
                <div className="search-page__grid">
                    {Array.from({ length: 10 }).map((_, idx) => (
                        <div key={idx} className="search-page__skeleton" />
                    ))}
                </div>
            ) : combinedResults.length === 0 ? (
                <div className="search-page__empty">
                    No results found for "{debouncedQuery}".
                </div>
            ) : (
                <div className="search-page__grid">
                    {combinedResults.map((item) => (
                        <MediaCard key={item.id} item={item} onPlay={onPlay} />
                    ))}
                </div>
            )}
        </div>
    )
}