import { useContext } from 'react'
import { MusicContext } from '../context/MusicContext.jsx'

export default function SongRow(props) {
  const result = useContext(MusicContext)
  const cancion = props.cancion
  const meGusta = result.likes.includes(cancion.id)

  return (
    <li className="song-row">
      <span className="song-number">{props.numero}</span>
      <button
        type="button"
        className="song-title song-play"
        onClick={() => result.reproducir(cancion, props.album)}
        aria-label={`Reproducir ${cancion.titulo}`}
      >
        {cancion.titulo}
      </button>
      <button
        type="button"
        className="like-button"
        onClick={() => result.toggleLike(cancion.id)}
        aria-pressed={meGusta}
        aria-label={
          meGusta
            ? `Quitar me gusta de ${cancion.titulo}`
            : `Dar me gusta a ${cancion.titulo}`
        }
      >
        {meGusta ? '♥' : '♡'}
      </button>
      <span className="song-duration">{cancion.duracion}</span>
    </li>
  )
}