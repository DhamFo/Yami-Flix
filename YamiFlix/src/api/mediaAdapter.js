export function normalizeTmdbItem(item){
    const isTv = item.mediaType === "tv" || Boolean(item.first_air_date)

    return{
        id : `{tmdb-${item.id}`,
        rawId : item.id,
        mediaType : isTv ? "tv" : "movie",
        source : "netflix",
        title : item.title || item.name || "Untitled",
        poster : item.poster_path ? `tmdb-img/w500${item.poster_path}` :  "/fallback-poster.png", 
        banner : item.backdrop_path ? `tmdb-img/original${item.backdrop_path}` : item.poster_path ?  `tmdb-img/original${item.poster_path}` : "",
        rating : item.vote_average ? `${item.vote_average.toFixed(1)} ★` : "N/A",
        year : (item.release_date || item.first_air_date || "").slice(0, 4) || "Unknown",
        synopsis: item.overview || "No description available.",
        genres: item.genres?.map((g) => g.name) || [],
        trailerYoutubeId: null,
    }
}