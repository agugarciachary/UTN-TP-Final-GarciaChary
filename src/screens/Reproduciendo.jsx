import { useContext } from 'react'
import { Link } from 'react-router'
import { MusicContext } from '../context/MusicContext.jsx'

export default function Reproduciendo() {
  const result = useContext(MusicContext)
  const actual = result.actual

  if (actual === null) {
    return (
      <section className="reproduciendo">
        <h1>Reproduciendo</h1>
        <p>Todavía no elegiste nada para escuchar.</p>
        <Link to="/">Volver al inicio</Link>
      </section>
    )
  }

  return (
    <section className="reproduciendo">
      <Link to="/">← Volver al inicio</Link>
      <div className="reproduciendo-portada" style={{ backgroundColor: actual.color }}>
        <span>{actual.titulo}</span>
      </div>
      <h1>{actual.titulo}</h1>
      <p className="reproduciendo-artista">{actual.artista}</p>
      <p className="reproduciendo-duracion">Duración: {actual.duracion}</p>
      <button
        className="player-play"
        onClick={result.alternarPlay}
        aria-label={result.sonando ? 'Pausar' : 'Reproducir'}
      >
        {result.sonando ? '⏸' : '▶'}
      </button>
    </section>
  )
}