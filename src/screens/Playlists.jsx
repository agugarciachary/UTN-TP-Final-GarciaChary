import { useContext } from 'react'
import { MusicContext } from '../context/MusicContext.jsx'
import PlaylistForm from '../components/PlaylistForm.jsx'

export default function Playlists() {
  const result = useContext(MusicContext)

  const items = []
  for (const playlist of result.playlists) {
    items.push(
      <li key={playlist.id} className="playlist-item">
        <h3>{playlist.nombre}</h3>
        {playlist.descripcion !== '' && <p>{playlist.descripcion}</p>}
      </li>
    )
  }

  return (
    <section className="playlists">
      <h1>Tus playlists</h1>
      <p>Canciones con me gusta: {result.likes.length}</p>
      <PlaylistForm />
      {items.length === 0 ? (
        <p>Todavía no creaste ninguna playlist.</p>
      ) : (
        <ul className="playlist-list">{items}</ul>
      )}
    </section>
  )
}