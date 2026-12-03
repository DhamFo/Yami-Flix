import { normalizeTmdbItem } from "./mediaAdapter";

const TMDB_BASE_URL = import.meta.env.DEV
  ? "https://api.themoviedb.org/3"
  : "/tmdb-api";

const READ_TOKEN = (import.meta.env.VITE_TMDB_READ_TOKEN || "")
  .trim()
  .replace(/^["']|["']$/g, "");

async function fetchTmdb(endpoint) {
  const response = await fetch(`${TMDB_BASE_URL}${endpoint}`, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${READ_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB Error: ${response.status}`);
  }
  return response.json();
}

export async function getTrendingAll() {
    const data = await fetchTmdb("/trending/all/week?language=en-US")
    return (data.results || []).filter((item) => item.media_type === "movie" || item.media_type === "tv").map(normalizeTmdbItem)
}

export async function getPopularMovies() {
    const data = await fetchTmdb("/movie/popular?language=en-US&page=1")
    return(data.results || []).map((item) => normalizeTmdbItem({...item, media_type : "movie"}))
}

export async function getTopSeries() {
    const data = await fetchTmdb("/tv/top_rated?language=en-US&page=1")
    return(data.results || []).map((item) => normalizeTmdbItem({...item, media_type : "tv"}))
}

export async function getTmdbDetails(mediaType, rawId) {
    const data = await fetchTmdb(`/${mediaType}/${rawId}?language=en-US`)
    return normalizeTmdbItem({...data, media_type : mediaType})
}

export async function getTmdbTrailerKey(mediaType, rawId) {
    const data = await fetchTmdb(`/${mediaType}/${rawId}/videos?language=en-US`)
    const videos = data.results || []
    const trailer = videos.find( v => v.site === "Youtube" && v.site === "Trailer") || videos.find( v => v.site === "Youtube")

    return trailer ? trailer.key : null
}

export async function searchTmdb(query) {
    
    if(!query.trim())   return [];
    const data = await fetchTmdb(`/search/multi?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`)
    return (data.results || [])
    .filter((item) => item.media_type === "movie" || item.media_type === "tv")
    .map(normalizeTmdbItem);
}