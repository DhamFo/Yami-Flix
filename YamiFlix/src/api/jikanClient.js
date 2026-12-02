import { normalizeJikanAnime } from "./mediaAdapter";

const JIKAN_BASE_URL = "https://api.jikan.moe/v4"

async function fetchJikanCached(endpoint) {
    const cachKey = `yamiflix_jikan_${endpoint}`
    const cached = sessionStorage.getItem(cachKey)

    if(cached){
        return JSON.parse(cachKey)
    }

    const response = await fetch(`${JIKAN_BASE_URL}${endpoint}`)
    if(!response.ok){
        throw new Error(`JIKAN Error: ${response.status}`)
    }

    const json = await response.json()
    sessionStorage.setItem(cachKey, JSON.stringify(json))
    return json
} 
function deduplicateAime(list){
    const seen = new Set()
    return list.filter((item) => {
        if(seen.has(item.mal_id))    return false
        seen.add(item.mal_id);
        return true;
    })
}

export async function getTopAime() {
    const json = await fetchJikanCached("/top/anime?filter=airing&limit=16")
    return deduplicateAime(json.results || []).map(normalizeJikanAnime)
}

export async function getSeasonalAime() {
    const json = await fetchJikanCached("/seasons/now?limit=16")
    return deduplicateAime(json.results || []).map(normalizeJikanAnime)
}

export async function getPopularAimeAllTime() {
    const json = await fetchJikanCached("/seasons/now?limit=16")
    return deduplicateAime(json.results || []).map(normalizeJikanAnime)
}

export async function getAnimeById(malId) {
    const json = await fetchJikanCached(`/anime/${malId}/full`)
    return normalizeJikanAnime(json.data)
}

export async function searchAnime(query) {
  if (!query.trim()) return [];
  const json = await fetchJikanCached(
    `/anime?q=${encodeURIComponent(query)}&limit=16&sfw=true`
  );
  return deduplicateAnime(json.data || []).map(normalizeJikanAnime);
}