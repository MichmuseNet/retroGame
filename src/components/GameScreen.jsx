import React, { useState, useEffect, useMemo } from 'react'

function GameScreen({ myPokeSelection, pcPokeSelection }) {
  const myPokemon = myPokeSelection[0];
  const pcPokemon = pcPokeSelection[0];

  // Estados de salud
  const [myHp, setMyHp] = useState(100);
  const [pcHp, setPcHp] = useState(100);
  const [mensaje, setMensaje] = useState(`¿Qué debe hacer ${myPokemon?.name}?`);
  const [isTurnoPc, setIsTurnoPc] = useState(false);

  // Generamos daños fijos para los ataques de este combate usando useMemo
  // Así cada botón mostrará un número que no cambia cada vez que renderiza
  const ataquesConDanio = useMemo(() => {
    return myPokemon?.moves?.slice(0, 4).map(move => ({
      nombre: move.move.name,
      danioBase: Math.floor(Math.random() * (30 - 12) + 12) // Daño entre 12 y 30
    }));
  }, [myPokemon]);

  // Función de ataque del jugador
  const handleAtaque = (ataque) => {
    if (isTurnoPc || pcHp <= 0 || myHp <= 0) return;

    setPcHp((prev) => Math.max(0, prev - ataque.danioBase));
    setMensaje(`${myPokemon?.name} usó ${ataque.nombre} e hizo ${ataque.danioBase} de daño!`);
    setIsTurnoPc(true);
  };

  // Turno de la PC (Respuesta)
  useEffect(() => {
    if (isTurnoPc && pcHp > 0) {
      const timer = setTimeout(() => {
        const danioPc = Math.floor(Math.random() * (25 - 10) + 10);
        const movPc = pcPokemon?.moves[Math.floor(Math.random() * 4)]?.move?.name;
        
        setMyHp((prev) => Math.max(0, prev - danioPc));
        setMensaje(`${pcPokemon?.name} contraatacó con ${movPc} (${danioPc} daño)`);
        setIsTurnoPc(false);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isTurnoPc, pcHp, pcPokemon]);

  return (
    <div className="w-[500px] h-[400px] bg-[#050505] border border-[#1a1a1a] shadow-2xl flex flex-col justify-between p-4 font-mono">
      
      {/* HUD Enemigo */}
      <div className="flex justify-start items-start gap-3">
        <div className="bg-[#0a0a0a] border border-[#222] p-2 rounded-lg w-44">
          <div className="flex justify-between items-center">
            <p className="text-white text-[10px] uppercase">{pcPokemon?.name}</p>
            <span className="text-[8px] text-gray-500">Lv. 50</span>
          </div>
          <div className="w-full h-1.5 bg-[#111] mt-1 border border-[#222]">
            <div 
              className={`h-full transition-all duration-500 ${pcHp > 50 ? 'bg-green-600' : pcHp > 20 ? 'bg-yellow-500' : 'bg-red-600'}`}
              style={{ width: `${pcHp}%` }}
            ></div>
          </div>
        </div>
        <img src={pcPokemon?.sprites?.front_default} className={`w-20 h-20 brightness-125 ${pcHp <= 0 ? 'grayscale opacity-20' : ''}`} alt="enemy" />
      </div>

      {/* Pantalla de Texto de Batalla */}
      <div className="bg-[#111] border-x border-[#222] py-2 px-4 mx-2">
        <p className="text-white text-[9px] uppercase leading-tight">
          {pcHp <= 0 ? "¡OBJETIVO ELIMINADO!" : myHp <= 0 ? "SISTEMA CAÍDO..." : mensaje}
        </p>
      </div>

      {/* HUD Jugador */}
      <div className="flex justify-end items-end gap-3 mb-2">
        <img src={myPokemon?.sprites?.back_default || myPokemon?.sprites?.front_default} className={`w-28 h-28 ${myHp <= 0 ? 'grayscale opacity-20' : ''}`} alt="player" />
        <div className="bg-[#0a0a0a] border border-[#222] p-2 rounded-lg w-44">
          <p className="text-white text-[10px] uppercase">{myPokemon?.name}</p>
          <div className="w-full h-1.5 bg-[#111] mt-1 border border-[#222]">
            <div 
              className={`h-full transition-all duration-500 ${myHp > 50 ? 'bg-white' : 'bg-red-800'}`}
              style={{ width: `${myHp}%` }}
            ></div>
          </div>
          <p className="text-[8px] text-right text-gray-400 mt-1">SISTEMA HP: {myHp}/100</p>
        </div>
      </div>

      {/* PANEL DE ATAQUES CON DAÑO VISIBLE */}
      <div className="border-t border-[#222] pt-3">
        <div className="grid grid-cols-2 gap-2">
          {ataquesConDanio?.map((ataque, index) => (
            <button 
              key={index}
              disabled={isTurnoPc || myHp <= 0 || pcHp <= 0}
              onClick={() => handleAtaque(ataque)}
              className="flex justify-between items-center py-2 px-3 border border-[#1a1a1a] hover:border-white/40 hover:bg-white/5 disabled:opacity-20 transition-all group"
            >
              <span className="text-white text-[9px] uppercase tracking-tighter">{ataque.nombre}</span>
              <span className="text-[8px] text-gray-600 group-hover:text-red-500 font-bold">
                DMG: {ataque.danioBase}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GameScreen