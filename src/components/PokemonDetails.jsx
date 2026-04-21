import React from 'react'
 
 function PokemonDetails({ pokemones, position }) {
    const pokemonEnMira = pokemones.find(p => p.id === position);

  if (!pokemonEnMira) return null;

   return (
    <div className="mt-8 bg-[#0a0a0a] p-5 border border-[#1a1a1a] font-mono w-[450px] shadow-2xl rounded-xl"> 
      
      {/* Cabecera: ID y Nombre */}
      <div className="flex justify-between items-center mb-4 border-b border-[#222] pb-2">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          Ref_00{pokemonEnMira.id}
        </span>
        <h2 className="text-xl font-bold text-white capitalize tracking-tighter">
          {pokemonEnMira.name}
        </h2>
      </div>
      
      {/* SECCIÓN DE TRES IMÁGENES (Frente, Espalda, Shiny/Lado) */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="flex flex-col items-center bg-[#111] p-2 rounded-lg border border-[#222]">
            <img src={pokemonEnMira.sprites?.front_default} className="w-20 h-20 brightness-110" alt="frente" />
            <span className="text-[7px] text-gray-500 mt-1">FRONT_V</span>
        </div>
        
        <div className="flex flex-col items-center bg-[#111] p-2 rounded-lg border border-[#222]">
            <img src={pokemonEnMira.sprites?.back_default || pokemonEnMira.sprites?.front_default} className="w-20 h-20 brightness-110" alt="atras" />
            <span className="text-[7px] text-gray-500 mt-1">BACK_V</span>
        </div>

        <div className="flex flex-col items-center bg-[#111] p-2 rounded-lg border border-[#222]">
            {/* Usamos el shiny front como versión especial o "de lado" */}
            <img src={pokemonEnMira.sprites?.front_shiny} className="w-20 h-20 brightness-110" alt="shiny" />
            <span className="text-[7px] text-gray-500 mt-1">SPEC_V</span>
        </div>
      </div>

      {/* Stats / Movimientos */}
      <div className="bg-[#111] p-3 rounded-lg border border-[#222]">
        <p className="text-[9px] font-bold text-gray-400 mb-3 uppercase tracking-widest border-b border-[#222] pb-1">Data_Logs:</p>
        <ul className="space-y-2">
          {pokemonEnMira.moves?.slice(0, 4).map((item, index) => (
            <li key={index} className="flex justify-between items-center text-[10px]">
              <span className="text-white capitalize">{item.move?.name}</span>
              <span className="text-gray-600">------------------</span>
              <span className="text-white font-bold">{Math.floor(Math.random() * 50 + 50)} Pwr</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-900 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-gray-800"></div>
        </div>
        <span className="text-[8px] text-gray-600">SISTEMA_OPERATIVO_V2.0</span>
      </div>
    </div>
  )
}

export default PokemonDetails;