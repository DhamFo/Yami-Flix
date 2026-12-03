import { normalizeAniListAnime } from "./mediaAdapter";

const ANILIST_URL = "https://graphql.anilist.co"

const MEDIA_FIELDS = `
    id
    title { romaji english }
    coverImage { extraLarge Large}
    bannerImage
    averageScore
    seasonYear
    startData { year }
    description(asHtml: false)
    genres
    trailer {id site}
`
async function queryAniList(query, variables = {}) {
    const cachKey = `yamiflix_anilist_${JSON.stringify({query, variables})}`
    const cached = sessionStorage.getItem(cachKey)

    if(cached){
        return JSON.parse(cachKey)
    }

    const response = await fetch(ANILIST_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
        },
        body: JSON.stringify({query, variables})
    })

    if(!response.ok){
        throw new Error(`AniList Error: ${response.status}`)
    }

    const json = await response.json()
    sessionStorage.setItem(cachKey, JSON.stringify(json.data))
    return json.data
} 

export async function getTopAime() {

    const query =`
        query{
            Page(page : 1, perPage : 16){
                media(Type: ANIME, status: RELEASING, sort: POPULARITY_DESC, isAdult: false) {
                    ${MEDIA_FIELDS}
                }
            }
        }
    ` 
    const data = await queryAniList(query)
    return (data.Page?.media || []).map(normalizeAniListAnime)
}

export async function getSeasonalAime() {
    const query = `
        query {
            Page(page: 1, perPage: 16) {
                media(type: ANIME, sort: TRENDING_DESC, isAdult: false) {
                ${MEDIA_FIELDS}
                }
            }
        }
    `;
  const data = await queryAniList(query);
  return (data.Page?.media || []).map(normalizeAniListAnime);
}

export async function getPopularAimeAllTime() {
    const query = `
        query {
            Page(page: 1, perPage: 16) {
                media(type: ANIME, sort: SCORE_DESC, isAdult: false) {
                ${MEDIA_FIELDS}
                }
            }
        }
  `;
  const data = await queryAniList(query);
  return (data.Page?.media || []).map(normalizeAniListAnime);
}

export async function getAnimeById(id) {
    const query = `
        query ($id: Int) {
            Media(id: $id, type: ANIME) {
                ${MEDIA_FIELDS}
            }
        }
  `;
  const data = await queryAniList(query, { id: Number(id) });
  return normalizeAniListAnime(data.Media);
}

export async function searchAnime(search) {
  if (!search.trim()) return [];
  const query = `
    query ($search: String) {
      Page(page: 1, perPage: 16) {
        media(type: ANIME, search: $search, isAdult: false) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;
  const data = await queryAniList(query, { search });
  return (data.Page?.media || []).map(normalizeAniListAnime);
}