import { createContext, useState } from 'react'
import { albums } from '../data/albums.js'

// eslint-disable-next-line react-refresh/only-export-components
export const MusicContext = createContext()

export function MusicContextProvider(props) {
  const [likes, setLikes] = useState([])
  const [playlists, setPlaylists] = useState([])
  const [actual, setActual] = useState(null)
  const [recientes, setRecientes] = useState([])
  const [sonando, setSonando] = useState(false)

  function toggleLike(idCancion) {
    if (likes.includes(idCancion)) {
      const sinEsa = likes.filter(function (id) {
        return id !== idCancion
      })
      setLikes(sinEsa)
    } else {
      setLikes([...likes, idCancion])
    }
  }

  function agregarPlaylist(nombre, descripcion) {
    const nueva = { id: playlists.length + 1, nombre: nombre, descripcion: descripcion }
    setPlaylists([...playlists, nueva])
  }

  function reproducir(cancion, album) {
    const nueva = {
      titulo: cancion.titulo,
      artista: album.artista,
      color: album.color,
      duracion: cancion.duracion,
    }
    setActual(nueva)
    setSonando(true)
    const sinRepetir = recientes.filter(function (item) {
      return item.titulo !== nueva.titulo
    })
    setRecientes([nueva, ...sinRepetir].slice(0, 6))
  }

  function alternarPlay() {
    if (actual !== null) {
      setSonando(!sonando)
    }
  }

  const providerValues = {
    albums: albums,
    likes: likes,
    playlists: playlists,
    recientes: recientes,
    toggleLike: toggleLike,
    agregarPlaylist: agregarPlaylist,
    actual: actual,
    reproducir: reproducir,
    sonando: sonando,
    alternarPlay: alternarPlay,
  }

  return (
    <MusicContext.Provider value={providerValues}>
      {props.children}
    </MusicContext.Provider>
  )
}