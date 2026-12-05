import { useState, useEffect } from "react"
import { Link, useNavigate, NavLink, useLocation } from "react-router"
import { Search } from "lucide-react"
import './Navbar.css'
import { useWatchList } from "../../context/WatchList"


const NAV_ITEMS = [
    {label : "Home", path : "/"},
    {label : "Movies", path : "/movies"},
    {label : "Tv shows" , path :"/tvshows"},
    {label : "Anime", path : "/anime"},
    { label: "My List", path: "/my-list" }
]

const MODE = [
    {id : "all", label : "All"},
    {id : "netflix", label : "Netflix"},
    {id : "crunchyroll", label : "crunchyroll"},
]


export default function NavBar(){
    const {platForm, setPlatform, myList} = useWatchList();
    const [searchQuery, setSearchQuery] = useState("");
    const [scrolled, setScrolled] = useState(false)
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener("scroll", handleScroll, {passive: true})
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
        if(location.pathname === "/search"){
            const q = new URLSearchParams(location.search).get("q") || ""
            setSearchQuery(q)
        }else{
            setSearchQuery("")
        }
    }, [location.pathname, location.search])

    function handelSearchChange(e){
        const value = e.target.value;
        setSearchQuery(value);
        if(value.trim()){
            navigate(`/search?q=${encodeURIComponent(value)}`)
        }else if(location.pathname === "/search"){
            navigate("/search")
        }
    }
    return(
        <>
            <header className="navbar">
                <div className="navbar-container">
                    <div className="navbar-left">
                        <Link to="/" className="navbar-logo" aria-label="YamiFlix Home">
                            <span className="yami-logo">YAMI</span>
                            <span className="flix-logo">FLIX</span>
                        </Link>
                        <nav className="navbar-links" aria-label="Primary Navigation">
                            {NAV_ITEMS.map((item) =>(
                                <NavLink key={item.path} to={item.path} className={({isActive}) => `navbar-link ${isActive ? "navbar-link-active" : ""}`}>
                                    {item.label}
                                    {item.path == './my-list' && myList.length > 0 && (
                                        <span className="navbar-badge">{myList.length}</span>
                                    )}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                    <div className="navbar-right" >
                        <div className="mode-toggle" role="group" aria-label="Platform Filter">
                            {MODE.map((item) => (
                                <button id={item.id} type="button" className={`mode-toggle-btn mode-toggle-btn-${item.id} ${
                                    platForm === item.id ? "is-active" : ""
                                }`}
                                >{item.label}</button>
                            ))}
                        </div>
                    </div>
                    {location.pathname !== "/search" && (
                    <div className="navbar-search">
                        <Search size={16} className="navbar-search-icon" />
                        <input
                        type="text"
                        className="navbar-search-input"
                        placeholder="Movies, Animes, etc..."
                        value={searchQuery}
                        onChange={handelSearchChange}
                        aria-label="Search titles"
                        />
                    </div>
)}
                </div>
            </header>
        </>
    )
}