export default function SearchBar(props) {
  return (
    <form
      role="search"
      className="search-bar"
      onSubmit={(e) => e.preventDefault()}
    >
      <label htmlFor="busqueda">Buscar álbumes o canciones</label>
      <input
        id="busqueda"
        type="search"
        value={props.valor}
        onChange={props.onCambio}
        placeholder="¿Qué querés escuchar?"
      />
    </form>
  )
}