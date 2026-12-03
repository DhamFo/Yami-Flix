const IMG_BASE_URL = import.meta.env.DEV
  ? "https://image.tmdb.org/t/p"
  : "/tmdb-img";

export function normalizeTmdbItem(item) {
  const isTv = item.media_type === "tv" || Boolean(item.first_air_date);
  return {
    id: `tmdb-${item.id}`,
    rawId: item.id,
    mediaType: isTv ? "tv" : "movie",
    source: "netflix",
    title: item.title || item.name || "Untitled",
    poster: item.poster_path
      ? `${IMG_BASE_URL}/w500${item.poster_path}`
      : "/fallback-poster.svg",
    banner: item.backdrop_path
      ? `${IMG_BASE_URL}/original${item.backdrop_path}`
      : item.poster_path
      ? `${IMG_BASE_URL}/original${item.poster_path}`
      : "",
    rating: item.vote_average ? `${item.vote_average.toFixed(1)} ★` : "N/A",
    year: (item.release_date || item.first_air_date || "").slice(0, 4) || "Unknown",
    synopsis: item.overview || "No description available.",
    genres: item.genres?.map((g) => g.name) || [],
    trailerYoutubeId: null,
  };
}

export function normalizeAniListAnime(item) {
  return {
    id: `anime-${item.id}`,
    rawId: item.id,
    mediaType: "anime",
    source: "crunchyroll",
    title: item.title?.english || item.title?.romaji || "Untitled",
    poster:
      item.coverImage?.extraLarge ||
      item.coverImage?.large ||
      "/fallback-poster.svg",
    banner: item.bannerImage || item.coverImage?.extraLarge || "",
    rating: item.averageScore ? `${(item.averageScore / 10).toFixed(1)} ★` : "N/A",
    year: item.seasonYear || item.startDate?.year || "Unknown",
    synopsis: item.description
      ? item.description.replace(/<[^>]*>/g, "")
      : "No description available.",
    genres: item.genres || [],
    trailerYoutubeId: item.trailer?.site === "youtube" ? item.trailer.id : null,
  };
}