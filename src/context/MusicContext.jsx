import { createContext, useState } from 'react'
import { albums } from '../data/albums.js'
// eslint-disable-next-line react-refresh/only-export-components
export const MusicContext = createContext()

export function MusicContextProvider(props) {
  const [likes, setLikes] = useState([])
  const [playlists, setPlaylists] = useState([])
  const [actual, setActual] = useState(null)

  function toggleLike(idCancion) {
    if (likes.includes(idCancion)) {
      setLikes(likes.filter((id) => id !== idCancion))
    } else {
      setLikes([...likes, idCancion])
    }
  }

  function agregarPlaylist(nombre, descripcion) {
    const nueva = { id: playlists.length + 1 , nombre: nombre, descripcion: descripcion }
    setPlaylists([...playlists, nueva])
  }

  function reproducir(cancion, album) {
  setActual({
    titulo: cancion.titulo,
    artista: album.artista,
    color: album.color,
    duracion: cancion.duracion,
  })
}

  const providerValues = {
    albums: albums,
    likes: likes,
    playlists: playlists,
    toggleLike: toggleLike,
    agregarPlaylist: agregarPlaylist,
    actual: actual,
    reproducir: reproducir,
  }

  return (
    <MusicContext.Provider value={providerValues}>
      {props.children}
    </MusicContext.Provider>
  )
}