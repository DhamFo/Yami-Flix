import { useState } from 'react'
import './App.css'
import NavBar from './components/Navbar/Navbar'
import WatchListProvider from "./context/WatchList"
import { BrowserRouter } from 'react-router'

function App() {
  
  return (
    <WatchListProvider>
      <BrowserRouter>
        <div className='app-shell'>
          <NavBar />
        </div>
      </BrowserRouter> 
    </WatchListProvider> 
  )
}

export default App
