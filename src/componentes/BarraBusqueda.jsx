const TIPOS = [
  'all', 'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
];

export function BarraBusqueda({
  textoBusqueda,
  alCambiarTexto,
  alBuscar,
  alLimpiar,
  tipoSeleccionado,
  alCambiarTipo,
}) {
  return (
    <section className="controls">
      <form className="search-form" onSubmit={alBuscar}>
        <input
          type="text"
          className="search-input"
          placeholder="Nombre o número (ej. pikachu o 25)..."
          value={textoBusqueda}
          onChange={(e) => alCambiarTexto(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Buscar
        </button>
        {textoBusqueda && (
          <button type="button" className="btn btn-ghost" onClick={alLimpiar}>
            Limpiar
          </button>
        )}
      </form>

      <div className="type-filter">
        <label htmlFor="filtro-tipo">Tipo:</label>
        <select
          id="filtro-tipo"
          value={tipoSeleccionado}
          onChange={(e) => alCambiarTipo(e.target.value)}
        >
          {TIPOS.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo === 'all' ? 'Todos' : tipo.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
