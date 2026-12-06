export function ModalPokemon({ pokemon, alCerrar }) {
  if (!pokemon) return null;

  return (
    <div className="modal-fondo" onClick={alCerrar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="cerrar" onClick={alCerrar}>✕</button>
        <span className="num">#{String(pokemon.id).padStart(3, '0')}</span>
        <img src={pokemon.imagen} alt={pokemon.nombre} />
        <h2>{pokemon.nombre}</h2>
        <div className="tipos">
          {pokemon.tipos.map((t) => (
            <span className="tipo" key={t}>{t}</span>
          ))}
        </div>
        <div className="datos">
          <span>Altura: {pokemon.altura} m</span>
          <span>Peso: {pokemon.peso} kg</span>
        </div>
        <div className="stats">
          {pokemon.stats.map((s) => (
            <div className="stat" key={s.nombre}>
              <span>{s.nombre}</span>
              <strong>{s.valor}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
