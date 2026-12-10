import { Routes, Route } from 'react-router'
import Layout from './screens/Layout.jsx'
import Home from './screens/Home.jsx'
import AlbumDetail from './screens/AlbumDetail.jsx'
import Playlists from './screens/Playlists.jsx'
import NotFound from './screens/NotFound.jsx'
import Reproduciendo from './screens/Reproduciendo.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/album/:id" element={<AlbumDetail />} />
        <Route path="/playlists" element={<Playlists />} />
        <Route path="/reproduciendo" element={<Reproduciendo />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}