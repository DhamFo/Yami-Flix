import "./Footer.css"

export default function Footer() {
    return(
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <span className="logo-yami">YAMI</span>
                    <span className="logo-flix">FLIX</span>
                    <p className="footer-tagLine">
                        Hybrid Cinema &amp; Anime Discovery Platform
                    </p>
                </div>

                <div className="footer-attribution">
                    <img src="../public/Tmdb.new.ligi.svg" alt="TMDB Logo" className="footer-tmdb-logo"/>
                    <p>
                        This product uses the TMDB API and Jikan API, but is not endorsed or
                        certified by TMDB or MyAnimeList.
                    </p>
                </div>
            </div>
        </footer>
    )
}