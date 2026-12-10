import { useState, useContext } from 'react'
import { MusicContext } from '../context/MusicContext.jsx'

export default function PlaylistForm() {
  const result = useContext(MusicContext)
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (nombre.trim() === '') {
      setError('Ponele un nombre a la playlist.')
      return
    }
    result.agregarPlaylist(nombre.trim(), descripcion.trim())
    setNombre('')
    setDescripcion('')
    setError('')
  }

  return (
    <form className="playlist-form" onSubmit={handleSubmit}>
      <h2>Crear playlist</h2>

      <label htmlFor="nombre-playlist">Nombre</label>
      <input
        id="nombre-playlist"
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <label htmlFor="descripcion-playlist">Descripción (opcional)</label>
      <textarea
        id="descripcion-playlist"
        rows="3"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      {error !== '' && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}

      <button type="submit">Crear playlist</button>
    </form>
  )
}