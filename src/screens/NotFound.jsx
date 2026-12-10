import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section>
      <h1>404 - Página no encontrada</h1>
      <p>La página que buscás no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  )
}