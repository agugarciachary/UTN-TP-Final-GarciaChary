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

function coincideOtro(item, texto) {
  const buscado = texto.toLowerCase()
  if (item.titulo.toLowerCase().includes(buscado)) {
    return true
  }
  if (item.autor.toLowerCase().includes(buscado)) {
    return true
  }
  return false
}

function crearTarjeta(item, clave, reproducir) {
  return (
    <div key={clave} className="otro-card">
      <button
        className="otro-cover"
        style={{ backgroundColor: item.color }}
        onClick={() =>
          reproducir(
            { titulo: item.titulo, duracion: item.duracion },
            { artista: item.autor, color: item.color }
          )
        }
        aria-label={`Reproducir ${item.titulo}`}
      >
        <span>{item.titulo}</span>
      </button>
      <h3>{item.titulo}</h3>
      <p>{item.autor}</p>
    </div>
  )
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

  const tarjetasRecientes = []
  for (const item of result.recientes) {
    tarjetasRecientes.push(
      <li key={item.titulo}>
        <button
          className="quick-item"
          onClick={() =>
            result.reproducir(
              { titulo: item.titulo, duracion: item.duracion },
              { artista: item.artista, color: item.color }
            )
          }
          aria-label={`Reproducir ${item.titulo}`}
        >
          <span className="quick-cover" style={{ backgroundColor: item.color }}></span>
          <span className="quick-title">{item.titulo}</span>
        </button>
      </li>
    )
  }

  const tarjetasAlbumes = []
  for (const album of albums) {
    tarjetasAlbumes.push(<AlbumCard key={'album-' + album.id} album={album} />)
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
    tarjetasPodcasts.push(crearTarjeta(podcast, 'podcast-' + podcast.id, result.reproducir))
  }

  const tarjetasAudiolibros = []
  for (const libro of audiolibros) {
    tarjetasAudiolibros.push(crearTarjeta(libro, 'libro-' + libro.id, result.reproducir))
  }

  const mezcla = []
  for (let i = 0; i < albums.length; i++) {
    mezcla.push(<AlbumCard key={'album-' + albums[i].id} album={albums[i]} />)
    if (i < podcasts.length) {
      mezcla.push(crearTarjeta(podcasts[i], 'podcast-' + podcasts[i].id, result.reproducir))
    }
    if (i < audiolibros.length) {
      mezcla.push(crearTarjeta(audiolibros[i], 'libro-' + audiolibros[i].id, result.reproducir))
    }
  }

  const resultados = []
  if (busqueda !== '') {
    if (filtro === 'todo' || filtro === 'musica') {
      for (const album of albums) {
        if (coincide(album, busqueda)) {
          resultados.push(<AlbumCard key={'album-' + album.id} album={album} />)
        }
      }
    }
    if (filtro === 'todo' || filtro === 'podcasts') {
      for (const podcast of podcasts) {
        if (coincideOtro(podcast, busqueda)) {
          resultados.push(crearTarjeta(podcast, 'podcast-' + podcast.id, result.reproducir))
        }
      }
    }
    if (filtro === 'todo' || filtro === 'audiolibros') {
      for (const libro of audiolibros) {
        if (coincideOtro(libro, busqueda)) {
          resultados.push(crearTarjeta(libro, 'libro-' + libro.id, result.reproducir))
        }
      }
    }
  }

  let grilla = tarjetasAlbumes
  let tituloGrilla = 'Todos los álbumes'
  if (filtro === 'todo') {
    grilla = mezcla
    tituloGrilla = 'Para vos'
  }

  const buscando = busqueda !== ''
  const verMusica = !buscando && (filtro === 'todo' || filtro === 'musica')
  const verAccesos = !buscando && filtro === 'todo'
  const verRecientes = !buscando && filtro === 'todo' && result.recientes.length > 0
  const verPodcasts = !buscando && filtro === 'podcasts'
  const verAudiolibros = !buscando && filtro === 'audiolibros'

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

      {buscando && (
        <div>
          <h2>Resultados</h2>
          {resultados.length === 0 ? (
            <p>No encontramos resultados para "{busqueda}".</p>
          ) : (
            <div className="album-grid">{resultados}</div>
          )}
        </div>
      )}

      {verMusica && (
        <div>
          {verAccesos && <ul className="quick-grid">{accesos}</ul>}

          {verRecientes && (
            <div className="recientes">
              <h2>Escuchado recientemente</h2>
              <ul className="quick-grid">{tarjetasRecientes}</ul>
            </div>
          )}

          <h2>{tituloGrilla}</h2>
          <div className="album-grid">{grilla}</div>

          <div className="favoritas">
            <h2>Tus canciones con me gusta</h2>
            {favoritas.length === 0 ? (
              <p>Todavía no marcaste canciones con me gusta. Entrá a un álbum y tocá el corazón.</p>
            ) : (
              <ol className="song-list">{favoritas}</ol>
            )}
          </div>
        </div>
      )}

      {verPodcasts && (
        <div>
          <h2>Podcasts</h2>
          <div className="otro-grid">{tarjetasPodcasts}</div>
        </div>
      )}

      {verAudiolibros && (
        <div>
          <h2>Audiolibros</h2>
          <div className="otro-grid">{tarjetasAudiolibros}</div>
        </div>
      )}
    </section>
  )
}