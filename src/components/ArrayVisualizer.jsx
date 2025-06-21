import React, { useState } from 'react';

export default function ArrayVisualizer({ defaultSize, defaultValue }) {
  const [mode, setMode] = useState('custom');
  const [size, setSize] = useState(defaultSize);
  const [input, setInput] = useState('');
  const [array, setArray] = useState(Array(defaultSize).fill(defaultValue));

  // Handle mode toggle
  const handleModeChange = (newMode) => {
    setMode(newMode);
    setInput('');
    setSize(defaultSize);
    setArray(Array(defaultSize).fill(defaultValue));
  };

  // Handle array size input
  const handleSizeChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setSize(val ? Math.max(1, Math.min(20, Number(val))) : '');
  };

  // Handle custom array input
  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  // Generate array based on mode
  const handleGenerate = () => {
    const arrSize = Number(size) || defaultSize;
    if (mode === 'custom') {
      const values = input.split(',').map(v => v.trim()).filter(v => v !== '').map(Number);
      const valid = values.every(v => !isNaN(v));
      if (values.length > 0 && valid) {
        setArray(values.slice(0, arrSize).concat(Array(arrSize - values.length).fill('')));
      } else {
        setArray(Array(arrSize).fill(defaultValue));
      }
    } else {
      // random mode
      const randomArr = Array(arrSize).fill(0).map(() => Math.floor(Math.random() * 90 + 10));
      setArray(randomArr);
    }
  };

  return (
    <div className="bg-[#18172b] rounded-3xl p-4 md:p-8 mt-8 w-full max-w-4xl shadow-lg">
      <div className="flex gap-2 mb-8 justify-center">
        <button
          onClick={() => handleModeChange('custom')}
          className={`
            text-base sm:text-lg font-bold py-3 px-4 sm:px-8 rounded-l-2xl border-none cursor-pointer outline-none transition-colors duration-200
            ${mode === 'custom' ? 'bg-[#29283b] text-white shadow-[0_0_0_2px_#6c3ef4]' : 'bg-[#23223a] text-[#bdbdbd]'}
          `}
        >
          Custom Array
        </button>
        <button
          onClick={() => handleModeChange('random')}
          className={`
            text-base sm:text-lg font-bold py-3 px-4 sm:px-8 rounded-r-2xl border-none cursor-pointer outline-none transition-colors duration-200
            ${mode === 'random' ? 'bg-[#6c3ef4] text-white shadow-[0_0_0_2px_#6c3ef4]' : 'bg-[#23223a] text-[#bdbdbd]'}
          `}
        >
          Random Array
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-5 mb-8 justify-center">
        <span className="text-white text-lg sm:text-xl">Enter Array Size:</span>
        <input
          type="text"
          value={size}
          onChange={handleSizeChange}
          className="bg-[#23223a] text-white border-none rounded-xl py-3 px-5 text-lg w-16 outline-none text-center"
        />
        {mode === 'custom' && (
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="e.g. 5, 8, 12, 7, ..."
            className="bg-[#23223a] text-white border-none rounded-xl py-3 px-8 text-lg w-full max-w-xs sm:w-56 outline-none"
          />
        )}
        <button
          onClick={handleGenerate}
          className="bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white border-none rounded-xl py-3 px-10 font-bold text-lg cursor-pointer outline-none sm:ml-2 shadow-md transition-all duration-200"
        >
          Generate
        </button>
      </div>
      <div className="flex justify-center gap-2 sm:gap-4 mt-8 flex-wrap">
        {array.map((val, idx) => (
          <div key={idx} className="flex flex-col items-center mb-4">
            <span className="text-[#bdbdbd] text-sm sm:text-base mb-1">{`i=${idx}`}</span>
            <div className="bg-[#23223a] text-white rounded-2xl w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center text-xl sm:text-2xl font-bold shadow-md">
              {val !== '' ? val : ''}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 