import { useEffect } from 'react';

export function PokemonModal({ pokemon, onClose }) {
  useEffect(() => {
    if (!pokemon) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [pokemon, onClose]);

  if (!pokemon) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>

        <div className="modal-header">
          <span className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</span>
          <h2>{pokemon.name}</h2>
          <div className="types-row">
            {pokemon.types.map((type) => (
              <span key={type} className={`type-badge type-${type}`}>
                {type}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-visual">
            {pokemon.sprite && <img src={pokemon.sprite} alt={pokemon.name} />}
            <div className="measures">
              <div>
                <strong>Altura:</strong> {pokemon.height} m
              </div>
              <div>
                <strong>Peso:</strong> {pokemon.weight} kg
              </div>
            </div>
            <div className="abilities">
              <strong>Habilidades:</strong> {pokemon.abilities.join(', ')}
            </div>
          </div>

          <div className="modal-stats">
            <h3>Estadísticas base</h3>
            {pokemon.stats.map((stat) => {
              const pct = Math.min(100, Math.round((stat.value / 180) * 100));
              return (
                <div className="stat-row" key={stat.name}>
                  <div className="stat-label">
                    <span>{stat.name}</span>
                    <strong>{stat.value}</strong>
                  </div>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
