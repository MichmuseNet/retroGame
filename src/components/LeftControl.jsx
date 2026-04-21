import React from 'react'

function LeftControl({handleDirection}) {
  return (
    <div className="relative w-[110px] h-[280px] border-2 border-[#222] rounded-l-[3rem] bg-[#151515] shadow-2xl flex flex-col items-center justify-around py-8">
      {/* Joystick detallado */}
      <div className="relative w-20 h-20 bg-[#111] rounded-full border border-[#333] shadow-inner flex items-center justify-center">
        <div className="w-14 h-14 bg-[#1a1a1a] rounded-full border border-[#222] shadow-lg flex items-center justify-center">
          <div className="w-8 h-8 bg-[#222] rounded-full border border-[#333]"></div>
        </div>
      </div>

      {/* D-Pad (Cruceta) */}
      <div className="relative grid grid-cols-3 gap-1 p-2 bg-[#111] rounded-lg border border-[#222]">
        <div />
        <button onClick={() => handleDirection('up')} className="w-8 h-8 bg-[#222] hover:bg-[#333] text-gray-400 rounded-sm flex items-center justify-center text-[10px]">▲</button>
        <div />
        <button onClick={() => handleDirection('left')} className="w-8 h-8 bg-[#222] hover:bg-[#333] text-gray-400 rounded-sm flex items-center justify-center text-[10px]">◀</button>
        <div className="w-8 h-8 bg-[#1a1a1a] flex items-center justify-center">
           <div className="w-2 h-2 bg-[#333] rounded-full"></div>
        </div>
        <button onClick={() => handleDirection('right')} className="w-8 h-8 bg-[#222] hover:bg-[#333] text-gray-400 rounded-sm flex items-center justify-center text-[10px]">▶</button>
        <div />
        <button onClick={() => handleDirection('down')} className="w-8 h-8 bg-[#222] hover:bg-[#333] text-gray-400 rounded-sm flex items-center justify-center text-[10px]">▼</button>
      </div>
    </div>
  )
}

export default LeftControl