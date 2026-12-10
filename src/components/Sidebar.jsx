import { useContext } from 'react'
import { NavLink } from 'react-router'
import { MusicContext } from '../context/MusicContext.jsx'

export default function Sidebar() {
  const result = useContext(MusicContext)
  const playlists = result.playlists
  const likes = result.likes

  const items = []
  for (const playlist of playlists) {
    items.push(
      <li key={playlist.id} className="library-item">
        <span className="library-icon">♪</span>
        <div className="library-text">
          <p className="library-title">{playlist.nombre}</p>
          <p className="library-sub">Playlist</p>
        </div>
      </li>
    )
  }

  return (
    <nav className="sidebar" aria-label="Principal">
      <ul>
        <li><NavLink to="/" end>Inicio</NavLink></li>
        <li><NavLink to="/playlists">Tus playlists</NavLink></li>
      </ul>

      <section className="library" aria-label="Tu biblioteca">
        <h2>Tu biblioteca</h2>
        <ul className="library-list">
                   <li className="library-item">
            <span className="library-icon liked">♥</span>
            <div className="library-text">
              <p className="library-title">Me gusta</p>
              <p className="library-sub">
                {likes.length} {likes.length === 1 ? 'canción' : 'canciones'}
              </p>
            </div>
          </li>
          {items}
        </ul>
      </section>
    </nav>
  )
}