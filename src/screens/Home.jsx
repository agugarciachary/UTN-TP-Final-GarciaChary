import { useContext } from 'react'
import { useSearchParams } from 'react-router'
import { MusicContext } from '../context/MusicContext.jsx'
import AlbumCard from '../components/AlbumCard.jsx'
import SearchBar from '../components/SearchBar.jsx'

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

  const [searchParams, setSearchParams] = useSearchParams()
  const busqueda = searchParams.get('q') || ''

  function handleCambio(e) {
    const valor = e.target.value
    if (valor === '') {
      setSearchParams({})
    } else {
      setSearchParams({ q: valor })
    }
  }

  const tarjetas = []
  for (const album of albums) {
    if (coincide(album, busqueda)) {
      tarjetas.push(<AlbumCard key={album.id} album={album} />)
    }
  }

  return (
    <section className="home">
      <h1>Buenas tardes</h1>
      <SearchBar valor={busqueda} onCambio={handleCambio} />
      {tarjetas.length === 0 ? (
        <p>No encontramos resultados para "{busqueda}".</p>
      ) : (
        <div className="album-grid">{tarjetas}</div>
      )}
    </section>
  )
}