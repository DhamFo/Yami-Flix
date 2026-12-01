import HeroBanner from "../components/HeroBanner/HeroBanner"
import MediaRow from "../components/MediaRow/MedaiRow"
import { useWatchList } from "../context/WatchList";
import "./Home.css"

const DUMMY_HERO = {
  id: "anime-21",
  rawId: 21,
  mediaType: "anime",
  source: "crunchyroll",
  title: "One Piece",
  poster: "https://placehold.co/300x450/14141c/F47521?text=One+Piece",
  banner: "https://placehold.co/1400x650/181824/F47521?text=One+Piece+Hero+Banner",
  rating: "8.7 ★",
  year: "1999",
  synopsis:
    "Monkey D. Luffy sets off on an adventure with his pirate crew in hopes of finding the greatest treasure ever, known as the One Piece.",
  genres: ["Action", "Adventure", "Fantasy"],
  trailerYoutubeId: "MCb13lbVGE0",
};

const DUMMY_ITEMS = [
  {
    id: "tmdb-157336",
    rawId: 157336,
    mediaType: "movie",
    source: "netflix",
    title: "Interstellar",
    poster: "https://placehold.co/300x450/14141c/E50914?text=Interstellar",
    banner: "https://placehold.co/1400x650/181824/E50914?text=Interstellar",
    rating: "8.7 ★",
    year: "2014",
    synopsis: "A team of explorers travel through a wormhole in space.",
    genres: ["Adventure", "Drama", "Sci-Fi"],
    trailerYoutubeId: "zSWdZVtXT7E",
  },
  {
    id: "anime-5114",
    rawId: 5114,
    mediaType: "anime",
    source: "crunchyroll",
    title: "Fullmetal Alchemist: Brotherhood",
    poster: "https://placehold.co/300x450/14141c/F47521?text=FMAB",
    banner: "https://placehold.co/1400x650/181824/F47521?text=FMAB",
    rating: "9.1 ★",
    year: "2009",
    synopsis: "Two brothers search for a Philosopher's Stone after an attempt to revive their mother goes wrong.",
    genres: ["Action", "Adventure", "Fantasy"],
    trailerYoutubeId: "--IcmZkvL0Q",
  },
  {
    id: "tmdb-66732",
    rawId: 66732,
    mediaType: "tv",
    source: "netflix",
    title: "Stranger Things",
    poster: "https://placehold.co/300x450/14141c/E50914?text=Stranger+Things",
    banner: "https://placehold.co/1400x650/181824/E50914?text=Stranger+Things",
    rating: "8.6 ★",
    year: "2016",
    synopsis: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
    genres: ["Drama", "Mystery", "Sci-Fi"],
    trailerYoutubeId: "b9EkMc79ZSU",
  },
  {
    id: "anime-16498",
    rawId: 16498,
    mediaType: "anime",
    source: "crunchyroll",
    title: "Attack on Titan",
    poster: "https://placehold.co/300x450/14141c/F47521?text=Attack+on+Titan",
    banner: "https://placehold.co/1400x650/181824/F47521?text=Attack+on+Titan",
    rating: "8.5 ★",
    year: "2013",
    synopsis: "Humanity fights for survival behind giant walls against man-eating Titans.",
    genres: ["Action", "Drama", "Fantasy"],
    trailerYoutubeId: "MGRm4IzK1SQ",
  },
  {
    id: "tmdb-27205",
    rawId: 27205,
    mediaType: "movie",
    source: "netflix",
    title: "Inception",
    poster: "https://placehold.co/300x450/14141c/E50914?text=Inception",
    banner: "https://placehold.co/1400x650/181824/E50914?text=Inception",
    rating: "8.4 ★",
    year: "2010",
    synopsis: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task.",
    genres: ["Action", "Sci-Fi"],
    trailerYoutubeId: "YoHD9XEInc0",
  },
  {
    id: "anime-40748",
    rawId: 40748,
    mediaType: "anime",
    source: "crunchyroll",
    title: "Jujutsu Kaisen",
    poster: "https://placehold.co/300x450/14141c/F47521?text=Jujutsu+Kaisen",
    banner: "https://placehold.co/1400x650/181824/F47521?text=Jujutsu+Kaisen",
    rating: "8.6 ★",
    year: "2020",
    synopsis: "A boy swallows a cursed talisman and enters a school for Jujutsu Sorcerers.",
    genres: ["Action", "Supernatural"],
    trailerYoutubeId: "4A_X-Dvl0ws",
  },
];

export default function Home({onPlay}){
    const {platformMode, continueWatching} = useWatchList()

    const netflixItems = DUMMY_ITEMS.filter(item => item.source === "netflix")
    const crunchyrollItems = DUMMY_ITEMS.filter(item => item.source === "crunchyroll")

    const showNetflix = platformMode === "all" || platformMode === "netflix"
    const showCrunchyroll = platformMode === "all" || platformMode === "crunchyroll"

    return(
        <div className="home-page">
            <HeroBanner item={DUMMY_HERO} onPLay={onPlay}></HeroBanner>
            <div className="home-page-row">
                {continueWatching.lenght > 0 && (
                    <MediaRow title="Continue Watching" item={continueWatching} onPlay={onPlay}/>
                )}

                <MediaRow title = "All Platforms" item={DUMMY_ITEMS} onPlay={onPlay} />
                {showNetflix && (
                <MediaRow
                    title="Trending Movies & Series"
                    items={netflixItems}
                    onPlay={onPlay}
                />
                )}

                {showCrunchyroll && (
                <MediaRow
                    title="Top Airing Anime"
                    items={crunchyrollItems}
                    onPlay={onPlay}
                />
                )}
            </div>
            
        </div>
    )

}