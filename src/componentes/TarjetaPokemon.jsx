export function TarjetaPokemon({ pokemon, alElegir }) {
  return (
    <div className="card" onClick={() => alElegir(pokemon)}>
      <span className="num">#{String(pokemon.id).padStart(3, '0')}</span>
      <img src={pokemon.imagen} alt={pokemon.nombre} />
      <h2>{pokemon.nombre}</h2>
      <div className="tipos">
        {pokemon.tipos.map((t) => (
          <span className="tipo" key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
