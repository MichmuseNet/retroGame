import './App.css';
import Screen from './components/Screen';
import GameScreen from './components/GameScreen';
import LeftControl from './components/LeftControl';
import RightControl from './components/RightControl';
import PokemonDetails from './components/PokemonDetails'; 
import useFetch from './hooks/useFetch';
import { useEffect, useState } from 'react';

function App() {
  const url = 'https://pokeapi.co/api/v2/pokemon?limit=100&offset=0';
  const { data, loading, error } = useFetch(url);

  const [pokemones, setPokemones] = useState([]);
  const [position, setPosition] = useState(1);
  const [myPokeSelection, setMyPokeSelection] = useState([]);
  const [pcPokeSelection, setPcPokeSelection] = useState([]);

  const getListPokemones = () => {
    const list = data?.results?.filter((p) => p.url);
    const plist = list?.map((l) => fetch(l.url).then((res) => res.json()));
    Promise.all(plist).then((values) => {
      setPokemones(values);
    });
  };

  useEffect(() => {
    getListPokemones();
  }, [data]);

  const handleDirection = (direction) => {
    if (direction === 'right' && position + 1 < 101) {
      setPosition((prev) => prev + 1);
    } else if(direction === 'left' && position - 1 > 0){
      setPosition((prev) => prev - 1);
    } else if(direction === 'down' && position + 4 < 101){
      setPosition((prev) => prev + 4);
    } else if(direction === 'up' && position - 4 > 0){
      setPosition((prev) => prev - 4);
    }
  };

  function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
  }

  const computerSelection = () => {
    const rnd = getRandomInt(1, 100);
    const pc = pokemones.filter((p) => p.id === rnd);
    setPcPokeSelection(pc);
  }

  const handleSelection = () => {
    const selectPokemon = pokemones.filter((p) => p.id === position)
    setMyPokeSelection(selectPokemon);
    computerSelection();
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] p-4 transition-colors duration-500">
      {/* Contenedor de la Consola */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 bg-[#111] p-8 rounded-[3rem] border border-[#222] shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        
        <LeftControl handleDirection={handleDirection} />
        
        <div className="flex flex-col items-center gap-4">
          {myPokeSelection.length > 0 && pcPokeSelection.length > 0 ? (
            <GameScreen 
              myPokeSelection={myPokeSelection} 
              pcPokeSelection={pcPokeSelection}
            />
          ) : (
            <Screen pokemones={pokemones} position={position} />
          )}
        </div>

        <RightControl 
          handleSelection={handleSelection} 
          setMyPokeSelection={setMyPokeSelection} 
          setPcPokeSelection={setPcPokeSelection} 
        />
      </div>

      {/* Detalles fuera de la consola para no saturar la pantalla principal */}
      {!myPokeSelection.length && (
        <PokemonDetails pokemones={pokemones} position={position} />
      )}
      
      {loading && <p className="mt-4 text-gray-500 font-mono animate-pulse">CARGANDO SISTEMA...</p>}
      {error && <p className="mt-4 text-red-900 font-mono">ERROR_CRÍTICO: {error.message}</p>}
    </main>
  );
}

export default App;