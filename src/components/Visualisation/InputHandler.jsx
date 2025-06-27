import React, { useState } from 'react';
import ArrayBox from './ArrayBox';

export default function ArrayVisualizer({ defaultSize = 5, defaultValue = 0, onGenerate }) {
  const [mode, setMode] = useState('custom');
  const [size, setSize] = useState(defaultSize);
  const [input, setInput] = useState('');
  const [array, setArray] = useState([10, 20, 30, 40, 50]);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setInput('');
    setSize(defaultSize);
    setArray([10, 20, 30, 40, 50]);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleSizeChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setSize(val ? Math.max(1, Math.min(20, Number(val))) : '');
  };

  const handleGenerate = () => {
    let newArray = [];
    if (mode === 'custom') {
      const values = input.split(',').map(v => v.trim()).filter(v => v !== '').map(Number);
      const valid = values.every(v => !isNaN(v));
      newArray = (values.length > 0 && valid) ? values : [10, 20, 30, 40, 50];
    } else {
      const arrSize = Number(size) || defaultSize;
      newArray = Array(arrSize).fill(0).map(() => Math.floor(Math.random() * 90 + 10));
    }
    setArray(newArray);
    if (onGenerate) onGenerate(newArray);
  };

  return (
    <div className="bg-[#18172b] rounded-3xl p-4 md:p-8 mt-8 w-full max-w-4xl shadow-lg">
      <div className="flex gap-2 mb-8 justify-center">
        {['custom', 'random'].map((m) => (
          <button
            key={m}
            onClick={() => handleModeChange(m)}
            className={`
              text-base sm:text-lg font-bold py-3 px-4 sm:px-8 border-none cursor-pointer outline-none transition-colors duration-200
              ${mode === m ? 'bg-[#6c3ef4] text-white shadow-[0_0_0_2px_#6c3ef4]' : 'bg-[#23223a] text-[#bdbdbd]'}
              ${m === 'custom' ? 'rounded-l-2xl' : 'rounded-r-2xl'}
            `}
          >
            {m === 'custom' ? 'Custom Array' : 'Random Array'}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-5 mb-8 justify-center">
        {mode === 'random' && (
          <>
            <span className="text-white text-lg sm:text-xl">Array Size:</span>
            <input
              type="text"
              value={size}
              onChange={handleSizeChange}
              className="bg-[#23223a] text-white border-none rounded-xl py-3 px-5 text-lg w-16 outline-none text-center"
            />
          </>
        )}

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

      {/* Render array using ArrayBox */}
      <div className="flex justify-center gap-2 sm:gap-4 mt-8 flex-wrap">
        {array.map((val, idx) => (
          <ArrayBox key={idx} value={val} index={idx} prefix="box" />
        ))}
      </div>
    </div>
  );
}
