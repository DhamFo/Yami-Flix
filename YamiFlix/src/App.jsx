import { useState } from 'react'
import './App.css'
import NavBar from './components/Navbar/Navbar'
import { BrowserRouter } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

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
