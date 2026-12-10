import { useContext } from 'react'
import { useParams, Link } from 'react-router'
import { MusicContext } from '../context/MusicContext.jsx'
import SongRow from '../components/SongRow.jsx'

export default function AlbumDetail() {
  const params = useParams()
  const result = useContext(MusicContext)

  let album = null
  for (const a of result.albums) {
    if (a.id === Number(params.id)) {
      album = a
    }
  }

  if (album === null) {
    return (
      <section>
        <h1>Álbum no encontrado</h1>
        <Link to="/">Volver al inicio</Link>
      </section>
    )
  }

  const filas = []
  let numero = 1
  for (const cancion of album.canciones) {
    filas.push(<SongRow key={cancion.id} cancion={cancion} album={album} numero={numero} />)
    numero = numero + 1
  }

  return (
    <section className="album-detail">
      <Link to="/">← Volver al inicio</Link>
      <header className="album-header">
        <div className="album-cover-big" style={{ backgroundColor: album.color }}>
          <span>{album.titulo}</span>
        </div>
        <div>
          <h1>{album.titulo}</h1>
          <p>
            {album.artista} · {album.anio} · {album.canciones.length} canciones
          </p>
        </div>
      </header>
      <ol className="song-list">{filas}</ol>
    </section>
  )
}