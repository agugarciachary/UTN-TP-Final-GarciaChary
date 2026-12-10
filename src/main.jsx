import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { MusicContextProvider } from './context/MusicContext.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <MusicContextProvider>
      <App />
    </MusicContextProvider>
  </BrowserRouter>
)