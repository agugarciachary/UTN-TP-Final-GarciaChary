# Swiftify

Aplicación web inspirada en Spotify, desarrollada como Trabajo Final de Frontend de la Diplomatura en Programación Web Full Stack (UTN).

- **Deploy:** https://utn-tp-final-garcia-chary.vercel.app/
- **Repositorio:** https://github.com/agugarciachary/UTN-TP-Final-GarciaChary

## Desafío elegido

Como el tema era libre, elegí hacer un clon de Spotify. Permite explorar una colección de álbumes de Taylor Swift, buscarlos por nombre de álbum o de canción, ver el detalle de cada álbum con sus canciones, marcar canciones con "me gusta" y crear playlists.

Las portadas se representan con colores propios de cada álbum, sin usar las imágenes oficiales.

## Páginas y rutas

| Ruta | Qué muestra |
| --- | --- |
| `/` | Inicio: buscador y grilla de álbumes |
| `/?q=texto` | Inicio filtrado por el texto buscado |
| `/album/:id` | Detalle de un álbum con su lista de canciones |
| `/playlists` | Formulario para crear playlists y listado de las creadas |
| `*` | Página 404 |

## Requisitos del trabajo

- **React:** proyecto creado con Vite.
- **Componentes:** `Sidebar`, `AlbumCard`, `SongRow`, `SearchBar`, `PlaylistForm`, y pantallas `Layout`, `Home`, `AlbumDetail`, `Playlists` y `NotFound`.
- **Estados (`useState`):** campos del formulario, mensaje de error, "me gusta" y playlists.
- **Contexto (Context API):** `MusicContext` comparte los álbumes, los "me gusta" y las playlists entre todas las páginas.
- **Routing con react-router:** rutas anidadas con `Outlet`, `NavLink`, `Link`, ruta 404 y parámetro de ruta con `useParams` (`/album/:id`).
- **Search params:** el buscador del inicio usa `useSearchParams` (`?q=`).
- **Formulario:** creación de playlists con inputs controlados y validación del nombre.
- **Responsive:** probado de 320px a 2000px con media queries y grid.
- **Accesibilidad:** fondo oscuro con letras claras, `lang="es"`, etiquetas `label` en los campos, `aria-label` y `aria-pressed` en los botones de "me gusta", foco visible con el teclado y títulos sobre degradé oscuro para que se lean en cualquier color.

## Librerías y herramientas

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [react-router](https://reactrouter.com/)
- [ESLint](https://eslint.org/)
- Fuente [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)
- Publicado en [Vercel](https://vercel.com/)

## Estructura del proyecto

```
src/
  main.jsx            BrowserRouter y MusicContextProvider
  App.jsx             Definición de rutas
  context/            MusicContext.jsx
  components/         Sidebar, AlbumCard, SongRow, SearchBar, PlaylistForm
  screens/            Layout, Home, AlbumDetail, Playlists, NotFound
  data/               albums.js
  index.css           Estilos
```

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

## Dificultades

- **Nombres de carpetas y mayúsculas:** en Mac las mayúsculas no importan, pero en Vercel (Linux) sí. Mantuve los nombres de carpetas siempre iguales en los imports.
- **Rutas al recargar en producción:** al recargar una página como `/album/3` en Vercel aparecía un 404, porque el servidor buscaba un archivo que no existe. Lo resolví con un `vercel.json` que redirige todo al `index.html`.
- **`useSearchParams`:** no lo habíamos visto en clase, así que tuve que aprender a leer y escribir parámetros en la URL.
- **Errores al declarar el Context:** al pegar el código dupliqué una declaración y aparecía un error de variable redeclarada. Además, ESLint avisaba que un archivo exportaba un contexto y un componente a la vez, y lo resolví con un comentario `eslint-disable-next-line`.
- **Publicación en Vercel:** al principio Vercel ofrecía clonar el repositorio en lugar de importarlo. Tuve que instalar la aplicación de GitHub en Vercel para poder importar el repositorio original.