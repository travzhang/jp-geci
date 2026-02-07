import { useState } from 'react'
import './App.css'
import lyricsData from './lyrics.json'

interface Lyric {
  jp: string
  jpRuby?: string
  cn: string
}

interface Song {
  title: string
  artist: string
  source: string
  lyrics: Lyric[]
}

function App() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0)
  const currentSong = lyricsData[currentSongIndex] as Song

  const handleNextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % lyricsData.length)
  }

  const handlePrevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + lyricsData.length) % lyricsData.length)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>日语歌词集</h1>
      </header>
      
      <main className="song-container">
        <div className="song-header">
          <h2>{currentSong.title}</h2>
          <p className="song-meta">{currentSong.artist} | {currentSong.source}</p>
        </div>
        
        <div className="lyric-container">
          {currentSong.lyrics.map((lyric, index) => (
            <div key={index} className="lyric-item">
              <p 
                className="jp-lyric"
                dangerouslySetInnerHTML={{ __html: lyric.jpRuby || lyric.jp }}
              />
              {/* <p className="cn-lyric">{lyric.cn}</p> */}
            </div>
          ))}
        </div>
        
        <div className="song-nav">
          <button onClick={handlePrevSong} className="nav-btn">上一首</button>
          <button onClick={handleNextSong} className="nav-btn">下一首</button>
          <button onClick={handlePrint} className="nav-btn print-btn">打印PDF</button>
        </div>
        
        <div className="song-index">
          {lyricsData.map((song, index) => (
            <button
              key={index}
              onClick={() => setCurrentSongIndex(index)}
              className={`index-btn ${index === currentSongIndex ? 'active' : ''}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
