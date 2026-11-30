import { useState, useEffect } from "react"
import { Link } from "react-router"


const NAV_ITEMS = [
    {label : "Home", path : "/"},
    {label : "Movies", path : "/movies"},
    {label : "Tv shows", path : "/tvshows"},
    {label : "Anime", path : "/anime"},
]

const MODE = [
    {id : "all", label : "All"},
    {id : "netflix", label : "Netflix"},
    {id : "crunchroll", label : "Crunchroll"},
]
export default function NavBar(){

    return(
        <>
            <header className="navbar">
                <div className="navbar-container">
                    <div className="navbar-left">
                        <Link to="/" className="navbar-logo" aria-label="YamiFlix Home">
                            <span className="yami-logo">YAMI</span>
                            <span className="flix-logo">FLIX</span>
                        </Link>
                    </div>
                </div>
            </header>
        </>
    )
}