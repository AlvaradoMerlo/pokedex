const BASE_URL = 'https://pokeapi.co/api/v2';

export async function fetchPokemonBatch(limit = 24, offset = 0) {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error('No se pudo cargar el listado de Pokémon.');
  const data = await res.json();

  const details = await Promise.all(
    data.results.map(async (item) => {
      const detailRes = await fetch(item.url);
      if (!detailRes.ok) throw new Error(`Error al obtener datos de ${item.name}`);
      return formatPokemon(await detailRes.json());
    })
  );

  return {
    pokemonList: details,
    totalCount: data.count,
  };
}

export async function fetchPokemonByNameOrId(query) {
  const cleanQuery = query.trim().toLowerCase();
  const res = await fetch(`${BASE_URL}/pokemon/${cleanQuery}`);
  if (!res.ok) throw new Error(`No se encontró ningún Pokémon con "${query}".`);
  return formatPokemon(await res.json());
}

function formatPokemon(raw) {
  return {
    id: raw.id,
    name: raw.name,
    sprite:
      raw.sprites?.other?.['official-artwork']?.front_default ||
      raw.sprites?.front_default ||
      '',
    types: raw.types.map((t) => t.type.name),
    height: (raw.height / 10).toFixed(1),
    weight: (raw.weight / 10).toFixed(1),
    abilities: raw.abilities.map((a) => a.ability.name),
    stats: raw.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
  };
}
