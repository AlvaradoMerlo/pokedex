export function PokemonCard({ pokemon, onSelect }) {
  const formattedId = `#${String(pokemon.id).padStart(3, '0')}`;

  return (
    <article
      className="pokemon-card"
      onClick={() => onSelect(pokemon)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onSelect(pokemon);
      }}
    >
      <div className="card-top">
        <span className="pokemon-id">{formattedId}</span>
      </div>

      <div className="sprite-box">
        {pokemon.sprite && (
          <img src={pokemon.sprite} alt={pokemon.name} loading="lazy" />
        )}
      </div>

      <h2 className="pokemon-name">{pokemon.name}</h2>

      <div className="types-row">
        {pokemon.types.map((type) => (
          <span key={type} className={`type-badge type-${type}`}>
            {type}
          </span>
        ))}
      </div>
    </article>
  );
}
