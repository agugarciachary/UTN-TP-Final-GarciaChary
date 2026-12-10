import { Outlet } from 'react-router'
import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Player from '../components/Player.jsx'

export default function Layout() {
  return (
    <div className="app-shell">
      <TopBar />
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
      <Player />
    </div>
  )
}