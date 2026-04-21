import React from 'react'

function RightControl({ handleSelection, setMyPokeSelection, setPcPokeSelection }) {
    const handleReset = () => {
        setMyPokeSelection([]);
        setPcPokeSelection([]);
    };

    return (
        <div className="w-[110px] h-[280px] border-2 border-[#222] bg-[#151515] rounded-r-[3rem] flex flex-col items-center justify-around py-8 shadow-2xl">
            {/* Panel de botones X, Y, A, B */}
            <div className="relative w-20 h-20">
                {/* Botón X (Arriba) */}
                <button className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#1a1a1a] border border-[#333] text-gray-400 rounded-full flex items-center justify-center text-xs font-bold hover:bg-[#222]">X</button>
                
                {/* Botón B (Abajo - Reset) */}
                <button 
                    onClick={handleReset}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#2a1a1a] border border-red-900/50 text-red-500 rounded-full flex items-center justify-center text-xs font-bold hover:bg-red-900/20"
                >B</button>
                
                {/* Botón Y (Izquierda) */}
                <button className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#1a1a1a] border border-[#333] text-gray-400 rounded-full flex items-center justify-center text-xs font-bold hover:bg-[#222]">Y</button>
                
                {/* Botón A (Derecha - Seleccionar) */}
                <button 
                    onClick={handleSelection}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#f0f0f0] border border-white text-black rounded-full flex items-center justify-center text-xs font-bold hover:bg-white shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                >A</button>
            </div>

            {/* Segundo Joystick sutil (Derecha) */}
            <div className="w-14 h-14 bg-[#111] rounded-full border border-[#333] shadow-inner flex items-center justify-center">
                <div className="w-8 h-8 bg-[#1a1a1a] rounded-full border border-[#222]"></div>
            </div>
        </div>
    )
}

export default RightControl