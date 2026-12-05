import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import WatchListProvider, { useWatchList } from "./context/WatchList"
import Home from './pages/Home page/Home'
import NavBar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Videomodal from './components/VideoModel/VideoModal'
import MoviesHub from './pages/MovieHub/MoviesHub'
import AnimeHub from './pages/AnimeHub/AnimeHub'
import Details from './pages/Details/Details'
import Search from "./pages/Search/Search"
import './App.css'
import MyList from './pages/MyList/MyList'


function AppContext(){
  const [activeTrailer, setActiveTrailer] = useState(null)
  const {addToHistory} = useWatchList();

  function handlePlayTrailer(item){
    addToHistory(item)
    setActiveTrailer(item)
  }

  return(
    <div className='app-shell'>
      <NavBar />
      <main className='app-main'>
        <Routes>
          <Route path='/' element={<Home onPlay={handlePlayTrailer}/>} />
          <Route path='/movies' element={<MoviesHub mode="movie" onPlay={handlePlayTrailer}/>} />
          <Route path='/tvshows' element={<MoviesHub mode="tv" onPlay={handlePlayTrailer}/>} />
          <Route path='/anime' element={<AnimeHub onPlay={handlePlayTrailer}/>} />
          <Route path='/my-list' element={<MyList onPlay={handlePlayTrailer}/>} />
          <Route path='/search' element={<Search onPlay={handlePlayTrailer}/>} />
          <Route path="/details/:source/:mediaType/:id" element={<Details onPlay={handlePlayTrailer} />}/>
          <Route path="/details/:mediaType/:id" element={<Details onPlay={handlePlayTrailer} />} />
        </Routes>
      </main>
      <Videomodal item={activeTrailer} onClose={() => setActiveTrailer(null)}/>
      <Footer />
    </div>
  )
}
export default function App() {
  
  return (
    <WatchListProvider>
      <BrowserRouter>
        <AppContext />
      </BrowserRouter> 
    </WatchListProvider> 
  )
}

