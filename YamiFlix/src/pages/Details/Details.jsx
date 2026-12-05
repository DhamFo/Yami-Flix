import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { Play, Plus, Check, ArrowLeft, Star, Calendar } from "lucide-react";
import { getTmdbDetails } from "../../api/tmdbClient";
import { getAnimeById } from "../../api/aniListClient";
import { useWatchList } from "../../context/WatchList";
import "./Details.css";

export default function Details({ onPlay }) {
  const {source, mediaType, id } = useParams();
  const navigate = useNavigate();
  const { isInMyList, toggleMyList } = useWatchList();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    const fetchDetails =
      mediaType === "anime" || source === "crunchyroll"
        ? getAnimeById(id)
        : getTmdbDetails(mediaType, id);

    fetchDetails
      .then((data) => {
        if (!active) return;
        setItem(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Details fetch error:", err);
        setError("Unable to load title details.");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [mediaType, id]);

  if (loading) {
    return (
      <div className="details-page details-page-loading">
        <div className="details-page-spinner" />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="details-page details-page-error">
        <p>{error || "Title not found."}</p>
        <button
          type="button"
          className="details-page-back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} /> Go Back
        </button>
      </div>
    );
  }

  const saved = isInMyList(item.id);
  const isAnime = item.source === "crunchyroll";

  return (
    <div className="details-page">
      <div
        className="details-page-backdrop"
        style={{
          backgroundImage: item.banner ? `url(${item.banner})` : "none",
        }}
      >
        <div className="details-page-backdrop-overlay" />
      </div>

      <div className="details-page-container">
        <button
          type="button"
          className="details-page-back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} /> Back
        </button>

        <div className="details-page-content">
          <img
            src={item.poster || "/fallback-poster.svg"}
            alt={item.title}
            className="details-page-poster"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/fallback-poster.svg";
            }}
          />

          <div className="details-page-info">
            <span
              className={`details-page-badge ${
                isAnime
                  ? "details-page-badge-crunchyroll"
                  : "details-page-badge-netflix"
              }`}
            >
              {isAnime ? "CRUNCHYROLL ANIME" : "NETFLIX / TMDB"}
            </span>

            <h1 className="details-page-title">{item.title}</h1>

            <div className="details-page-meta">
              <span className="details-page-meta-item">
                <Star size={16} /> {item.rating}
              </span>
              <span className="details-page-meta-item">
                <Calendar size={16} /> {item.year}
              </span>
              <span className="details-page-meta-type">
                {item.mediaType.toUpperCase()}
              </span>
            </div>

            {Array.isArray(item.genres) && item.genres.length > 0 && (
              <div className="details-page-genres">
                {item.genres.map((genre) => (
                  <span key={genre} className="details-page-genre-pill">
                    {genre}
                  </span>
                ))}
              </div>
            )}

            <p className="details-page-synopsis">{item.synopsis}</p>

            <div className="details-page-actions">
              <button
                type="button"
                className={`details-page-play-btn ${
                  isAnime ? "details-page-play-btn-crunchyroll" : ""
                }`}
                onClick={() => onPlay && onPlay(item)}
              >
                <Play size={18} fill="currentColor" /> Play Trailer
              </button>

              <button
                type="button"
                className="details-page-list-btn"
                onClick={() => toggleMyList(item)}
              >
                {saved ? <Check size={18} /> : <Plus size={18} />}
                {saved ? "In My List" : "Add to My List"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}