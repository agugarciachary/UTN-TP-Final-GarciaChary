import { useContext } from 'react'
import { Link } from 'react-router'
import { MusicContext } from '../context/MusicContext.jsx'
import { podcasts, audiolibros } from '../data/otros.js'

const albumesElegidos = ['Folklore', '1989', 'Fearless', 'Midnights']
const podcastsElegidos = ['Boquita Campeón', 'Romantasy Reading']
const audiolibrosElegidos = ['East of Eden', 'We Were Liars']

export default function Sidebar() {
  const result = useContext(MusicContext)
  const playlists = result.playlists
  const likes = result.likes
  const albums = result.albums

  const items = []

  for (const playlist of playlists) {
    items.push(
      <li key={'playlist-' + playlist.id} className="library-item">
        <span className="library-icon">♪</span>
        <div className="library-text">
          <p className="library-title">{playlist.nombre}</p>
          <p className="library-sub">Playlist</p>
        </div>
      </li>
    )
  }

  for (const album of albums) {
    if (albumesElegidos.includes(album.titulo)) {
      items.push(
        <li key={'album-' + album.id} className="library-item">
          <Link to={`/album/${album.id}`} className="library-link">
            <span className="library-icon" style={{ backgroundColor: album.color }}></span>
            <div className="library-text">
              <p className="library-title">{album.titulo}</p>
              <p className="library-sub">Álbum · {album.artista}</p>
            </div>
          </Link>
        </li>
      )
    }
  }

  for (const podcast of podcasts) {
    if (podcastsElegidos.includes(podcast.titulo)) {
      items.push(
        <li key={'podcast-' + podcast.id} className="library-item">
          <button
            className="library-link"
            onClick={() =>
              result.reproducir(
                { titulo: podcast.titulo, duracion: podcast.duracion },
                { artista: podcast.autor, color: podcast.color }
              )
            }
            aria-label={`Reproducir ${podcast.titulo}`}
          >
            <span className="library-icon" style={{ backgroundColor: podcast.color }}></span>
            <div className="library-text">
              <p className="library-title">{podcast.titulo}</p>
              <p className="library-sub">Podcast · {podcast.autor}</p>
            </div>
          </button>
        </li>
      )
    }
  }

  for (const libro of audiolibros) {
    if (audiolibrosElegidos.includes(libro.titulo)) {
      items.push(
        <li key={'libro-' + libro.id} className="library-item">
          <button
            className="library-link"
            onClick={() =>
              result.reproducir(
                { titulo: libro.titulo, duracion: libro.duracion },
                { artista: libro.autor, color: libro.color }
              )
            }
            aria-label={`Reproducir ${libro.titulo}`}
          >
            <span className="library-icon" style={{ backgroundColor: libro.color }}></span>
            <div className="library-text">
              <p className="library-title">{libro.titulo}</p>
              <p className="library-sub">Audiolibro · {libro.autor}</p>
            </div>
          </button>
        </li>
      )
    }
  }

  return (
    <nav className="sidebar" aria-label="Principal">
      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/playlists">Tus playlists</Link>
        </li>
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