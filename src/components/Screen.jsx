import React from 'react';
const Screen = ({ pokemones, position }) => {
  return (
    <div className="w-[450px] h-[300px] overflow-y-auto border-2 border-[#333] bg-[#111] rounded-lg custom-scrollbar">
      <div className="flex flex-wrap items-center justify-center p-4 gap-3">
        {pokemones?.map((pokemon, index) => {
          const isSelected = position === pokemon.id;
          return (
            <div key={index} 
              className={`flex flex-col items-center p-2 rounded transition-all duration-200 
                ${isSelected ? "bg-white/10 ring-1 ring-white scale-110" : "opacity-40"}`}>
              <img src={pokemon?.sprites?.front_default} alt={pokemon.name} className="w-16 h-16 grayscale brightness-125" />
              <p className="text-[9px] font-mono text-white uppercase">{pokemon.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Screen;