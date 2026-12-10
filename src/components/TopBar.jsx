import { Link, useNavigate, useSearchParams } from 'react-router'

export default function TopBar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const texto = searchParams.get('q') || ''

  function cambiar(evento) {
    const nuevo = evento.target.value
    if (nuevo === '') {
      navigate('/', { replace: true })
    } else {
      navigate('/?q=' + encodeURIComponent(nuevo), { replace: true })
    }
  }

  function enviar(evento) {
    evento.preventDefault()
  }

  return (
    <header className="top-bar">
      <Link to="/" className="top-logo">Swiftify</Link>

      <div className="top-center">
        <Link to="/" className="top-home" aria-label="Inicio">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z" fill="currentColor" />
          </svg>
        </Link>

        <form className="top-search" role="search" onSubmit={enviar}>
          <label htmlFor="busqueda-top" className="sr-only">
            Buscar álbumes o canciones
          </label>
          <input
            id="busqueda-top"
            type="search"
            placeholder="¿Qué querés escuchar?"
            value={texto}
            onChange={cambiar}
          />
        </form>
      </div>

      <div></div>
    </header>
  )
}