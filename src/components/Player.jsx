import { useContext } from 'react'
import { MusicContext } from '../context/MusicContext.jsx'

export default function Player() {
  const result = useContext(MusicContext)
  const actual = result.actual

  return (
    <footer className="player" aria-label="Reproductor">
      <div className="player-left">
        {actual ? (
          <div className="player-song">
            <span className="player-cover" style={{ backgroundColor: actual.color }}></span>
            <div>
              <p className="player-title">{actual.titulo}</p>
              <p className="player-artist">{actual.artista}</p>
            </div>
          </div>
        ) : (
          <p className="player-empty">Elegí una canción para reproducir</p>
        )}
      </div>

      <div className="player-center">
        <div className="player-buttons">
          <button type="button" className="player-button" aria-label="Anterior">⏮</button>
          <button type="button" className="player-play" aria-label="Reproducir">▶</button>
          <button type="button" className="player-button" aria-label="Siguiente">⏭</button>
        </div>
        <div className="player-progress">
          <span>0:00</span>
          <div className="player-bar"><div className="player-bar-fill"></div></div>
          <span>{actual ? actual.duracion : '0:00'}</span>
        </div>
      </div>

      <div className="player-right"></div>
    </footer>
  )
}