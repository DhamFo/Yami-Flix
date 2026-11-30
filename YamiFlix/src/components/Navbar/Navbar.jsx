import { useState, useEffect } from "react"
import { Link, NavLink } from "react-router"
import './Navbar.css'


const NAV_ITEMS = [
    {label : "Home", path : "/"},
    {label : "Movies", path : "/movies"},
    {label : "Tv shows", path : "/tvshows"},
    {label : "Anime", path : "/anime"},
    { label: "My List", path: "/my-list" }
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
                        <nav className="navbar-links" aria-label="Primary Navigation">
                            {NAV_ITEMS.map((item) =>(
                                <NavLink key={item.path} to={item.path} className={"navbar-link"}>
                                    {item.label}
                                    {/* {item.path == './my-list' && (
                                        <span className="navbar-badge">{item.label}</span>
                                    )} */}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                </div>
            </header>
        </>
    )
}