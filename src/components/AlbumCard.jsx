import { Link } from 'react-router'

export default function AlbumCard(props) {
  const album = props.album

  return (
    <Link to={`/album/${album.id}`} className="album-card">
      <div className="album-cover" style={{ backgroundColor: album.color }}>
        <span>{album.titulo}</span>
      </div>
      <h3>{album.titulo}</h3>
      <p>
        {album.anio} · {album.artista}
      </p>
    </Link>
  )
}