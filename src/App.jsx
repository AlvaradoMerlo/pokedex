import { useEffect, useState } from 'react';
import { cargarQuincePokemon, buscarUno } from './servicios/pokeApi';
import { TarjetaPokemon } from './componentes/TarjetaPokemon';
import { ModalPokemon } from './componentes/ModalPokemon';

export default function App() {
  const [pokemones, setPokemones] = useState([]);
  const [consulta, setConsulta] = useState('');
  const [seleccionado, setSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  async function cargarInicial() {
    setCargando(true);
    setError('');
    try {
      setPokemones(await cargarQuincePokemon());
    } catch {
      setError('Error al cargar los Pokémon.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarInicial();
  }, []);

  async function manejarBuscar(e) {
    e.preventDefault();
    if (!consulta.trim()) return cargarInicial();

    setCargando(true);
    setError('');
    try {
      const uno = await buscarUno(consulta);
      setPokemones([uno]);
    } catch (err) {
      setPokemones([]);
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  function limpiar() {
    setConsulta('');
    cargarInicial();
  }

  return (
    <div className="app">
      <header className="encabezado">
        <h1>Pokédex</h1>
        <p>React + Vite · PokéAPI</p>
      </header>

      <form className="buscador" onSubmit={manejarBuscar}>
        <input
          type="text"
          placeholder="Buscar por nombre o número..."
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
        />
        <button className="btn" type="submit">Buscar</button>
        {consulta && (
          <button className="btn btn-limpiar" type="button" onClick={limpiar}>
            Ver 15
          </button>
        )}
      </form>

      {cargando && <p className="mensaje">Cargando...</p>}
      {!cargando && error && <p className="mensaje">{error}</p>}

      {!cargando && !error && (
        <div className="grid">
          {pokemones.map((p) => (
            <TarjetaPokemon key={p.id} pokemon={p} alElegir={setSeleccionado} />
          ))}
        </div>
      )}

      <ModalPokemon pokemon={seleccionado} alCerrar={() => setSeleccionado(null)} />
    </div>
  );
}
