const POKEMON_TYPES = [
  'all', 'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
];

export function SearchBar({
  searchTerm,
  onSearchChange,
  onSearchSubmit,
  onClearSearch,
  selectedType,
  onTypeChange,
}) {
  return (
    <section className="controls" aria-label="Búsqueda y filtros">
      <form className="search-form" onSubmit={onSearchSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Buscar por nombre o #ID (ej. pikachu o 25)..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Buscar
        </button>
        {searchTerm && (
          <button type="button" className="btn btn-ghost" onClick={onClearSearch}>
            Limpiar
          </button>
        )}
      </form>

      <div className="type-filter">
        <label htmlFor="type-select">Tipo:</label>
        <select
          id="type-select"
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
        >
          {POKEMON_TYPES.map((type) => (
            <option key={type} value={type}>
              {type === 'all' ? 'Todos los tipos' : type.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
