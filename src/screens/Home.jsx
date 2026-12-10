import { useContext, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { MusicContext } from '../context/MusicContext.jsx'
import AlbumCard from '../components/AlbumCard.jsx'
import SongRow from '../components/SongRow.jsx'
import { podcasts, audiolibros } from '../data/otros.js'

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
  const [filtro, setFiltro] = useState('todo')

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

  const tarjetasPodcasts = []
  for (const podcast of podcasts) {
    tarjetasPodcasts.push(
      <li key={podcast.id} className="otro-card">
        <button
          className="otro-cover"
          style={{ backgroundColor: podcast.color }}
          onClick={() =>
            result.reproducir(
              { titulo: podcast.titulo, duracion: podcast.duracion },
              { artista: podcast.autor, color: podcast.color }
            )
          }
          aria-label={`Reproducir ${podcast.titulo}`}
        >
          <span>{podcast.titulo}</span>
        </button>
        <h3>{podcast.titulo}</h3>
        <p>{podcast.autor}</p>
      </li>
    )
  }

  const tarjetasAudiolibros = []
  for (const libro of audiolibros) {
    tarjetasAudiolibros.push(
      <li key={libro.id} className="otro-card">
        <button
          className="otro-cover"
          style={{ backgroundColor: libro.color }}
          onClick={() =>
            result.reproducir(
              { titulo: libro.titulo, duracion: libro.duracion },
              { artista: libro.autor, color: libro.color }
            )
          }
          aria-label={`Reproducir ${libro.titulo}`}
        >
          <span>{libro.titulo}</span>
        </button>
        <h3>{libro.titulo}</h3>
        <p>{libro.autor}</p>
      </li>
    )
  }

  const verMusica = filtro === 'todo' || filtro === 'musica'
  const verPodcasts = busqueda === '' && (filtro === 'todo' || filtro === 'podcasts')
  const verAudiolibros = busqueda === '' && (filtro === 'todo' || filtro === 'audiolibros')

  return (
    <section className="home">
      <h1>Buenas tardes</h1>

      <div className="chips">
        <button
          className={filtro === 'todo' ? 'chip chip-activo' : 'chip'}
          onClick={() => setFiltro('todo')}
          aria-pressed={filtro === 'todo'}
        >
          Todo
        </button>
        <button
          className={filtro === 'musica' ? 'chip chip-activo' : 'chip'}
          onClick={() => setFiltro('musica')}
          aria-pressed={filtro === 'musica'}
        >
          Música
        </button>
        <button
          className={filtro === 'podcasts' ? 'chip chip-activo' : 'chip'}
          onClick={() => setFiltro('podcasts')}
          aria-pressed={filtro === 'podcasts'}
        >
          Podcasts
        </button>
        <button
          className={filtro === 'audiolibros' ? 'chip chip-activo' : 'chip'}
          onClick={() => setFiltro('audiolibros')}
          aria-pressed={filtro === 'audiolibros'}
        >
          Audiolibros
        </button>
      </div>

      {verMusica && (
        <div>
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
        </div>
      )}

      {verPodcasts && (
        <div>
          <h2>Podcasts</h2>
          <ul className="otro-grid">{tarjetasPodcasts}</ul>
        </div>
      )}

      {verAudiolibros && (
        <div>
          <h2>Audiolibros</h2>
          <ul className="otro-grid">{tarjetasAudiolibros}</ul>
        </div>
      )}
    </section>
  )
}