import Sidebar from './components/Sidebar'
import MusicPlayer from './components/MusicPlayer'
import Playlist from './components/Playlist'
import './App.css'
import { useState } from 'react'

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <>
      <div className="app-container">
        <Sidebar />
        <MusicPlayer
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
        />
        <Playlist
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
        />
      </div>
    </>
  )
}

export default App
