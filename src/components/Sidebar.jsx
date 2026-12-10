import { NavLink } from 'react-router'

export default function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Principal">
      <p className="logo">Swiftify</p>
      <ul>
        <li>
          <NavLink to="/" end>
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/playlists">Tus playlists</NavLink>
        </li>
      </ul>
    </nav>
  )
}