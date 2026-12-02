import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'

import NavBar from './components/Navbar/Navbar'
import WatchListProvider, { useWatchList } from "./context/WatchList"
import './App.css'
import Home from './pages/Home'
import Footer from './components/Footer/Footer'

function AppContext(){

  const {addToHistory} = useWatchList();

  function handlePlayTrailer(item){
    addToHistory(item)
  }

  return(
    <div className='app-shell'>
      <NavBar />
      <main className='app-main'>
        <Routes>
          <Route path='/' element={<Home onPlay={handlePlayTrailer}/>} />
        </Routes>
      </main>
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

