import { useContext } from 'react'
import { Link, useSearchParams } from 'react-router'
import { MusicContext } from '../context/MusicContext.jsx'
import AlbumCard from '../components/AlbumCard.jsx'
import SongRow from '../components/SongRow.jsx'

function coincide(album, texto) {
  const buscado = texto.toLowerCase()
  if (album.titulo.toLowerCase().includes(buscado)) {
    return true
  }
  for (const cancion of album.canciones) {
    if (cancion.titulo.toLowerCase().includes(buscado)) {
      return true
    }
  }
  return false
}

export default function Home() {
  const result = useContext(MusicContext)
  const albums = result.albums

  const [searchParams] = useSearchParams()
  const busqueda = searchParams.get('q') || ''

  const accesos = []
  for (const album of albums.slice(0, 6)) {
    accesos.push(
      <li key={album.id}>
        <Link to={`/album/${album.id}`} className="quick-item">
          <span className="quick-cover" style={{ backgroundColor: album.color }}></span>
          <span className="quick-title">{album.titulo}</span>
        </Link>
      </li>
    )
  }

  const tarjetas = []
  for (const album of albums) {
    if (coincide(album, busqueda)) {
      tarjetas.push(<AlbumCard key={album.id} album={album} />)
    }
  }

  const favoritas = []
  let numero = 1
  for (const album of albums) {
    for (const cancion of album.canciones) {
      if (result.likes.includes(cancion.id)) {
        favoritas.push(
          <SongRow key={cancion.id} cancion={cancion} album={album} numero={numero} />
        )
        numero = numero + 1
      }
    }
  }

  return (
    <section className="home">
      <h1>Buenas tardes</h1>

      {busqueda === '' && <ul className="quick-grid">{accesos}</ul>}

      <h2>{busqueda === '' ? 'Todos los álbumes' : 'Resultados'}</h2>

      {tarjetas.length === 0 ? (
        <p>No encontramos resultados para "{busqueda}".</p>
      ) : (
        <div className="album-grid">{tarjetas}</div>
      )}

      {busqueda === '' && (
        <div className="favoritas">
          <h2>Tus canciones con me gusta</h2>
          {favoritas.length === 0 ? (
            <p>Todavía no marcaste canciones con me gusta. Entrá a un álbum y tocá el corazón.</p>
          ) : (
            <ol className="song-list">{favoritas}</ol>
          )}
        </div>
      )}
    </section>
  )
}