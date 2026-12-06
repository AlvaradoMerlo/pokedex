const API = 'https://pokeapi.co/api/v2/pokemon';

export async function cargarQuincePokemon() {
  const res = await fetch(`${API}?limit=15&offset=0`);
  const data = await res.json();

  const lista = await Promise.all(
    data.results.map(async (item) => {
      const r = await fetch(item.url);
      return formatear(await r.json());
    })
  );

  return lista;
}

export async function buscarUno(nombreOId) {
  const res = await fetch(`${API}/${nombreOId.trim().toLowerCase()}`);
  if (!res.ok) throw new Error('No se encontró ese Pokémon.');
  return formatear(await res.json());
}

function formatear(p) {
  return {
    id: p.id,
    nombre: p.name,
    imagen: p.sprites.other['official-artwork'].front_default || p.sprites.front_default,
    tipos: p.types.map((t) => t.type.name),
    altura: (p.height / 10).toFixed(1),
    peso: (p.weight / 10).toFixed(1),
    stats: p.stats.map((s) => ({ nombre: s.stat.name, valor: s.base_stat })),
  };
}
