import React, { useState } from 'react';
import ArrayBox from './ArrayBox';

export default function ArrayVisualizer({ defaultSize = 5, defaultValue = 0, onGenerate }) {
  const [mode, setMode] = useState('custom');
  const [size, setSize] = useState(defaultSize);
  const [input, setInput] = useState('');
  const [array, setArray] = useState([]);
  const [error, setError] = useState('');
  const [invalidValues, setInvalidValues] = useState(new Set());
  const [showDeclareMsg, setShowDeclareMsg] = useState(false);

  const fallbackArray = [10, 20, 30, 40, 50];

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setInput('');
    setSize(defaultSize);
    setArray([]);
    setError('');
    setInvalidValues(new Set());
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    setInvalidValues(new Set());
    setError('');
  };

  const handleSizeChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setSize(val ? Math.max(1, Math.min(20, Number(val))) : '');
  };

  const handleGenerate = () => {
    setError('');
    setInvalidValues(new Set());

    if (mode === 'custom') {
      if (input.trim() === '') {
        setArray(fallbackArray);
        if (onGenerate) onGenerate(fallbackArray);
        return;
      }

      const rawValues = input.split(',').map(v => v.trim()).filter(v => v !== '');
      const values = rawValues.map(Number);
      const invalidSet = new Set();
      const errors = [];

      rawValues.forEach((raw) => {
        const num = Number(raw);
        if (isNaN(num)) {
          invalidSet.add(raw);
        } else {
          if (!Number.isInteger(num)) invalidSet.add(raw);
          if (num < -99 || num > 999) invalidSet.add(raw);
        }
      });

      if ([...invalidSet].some(v => !Number.isInteger(Number(v)))) {
        errors.push('Enter only integers!');
      }
      if ([...invalidSet].some(v => {
        const n = Number(v);
        return Number.isInteger(n) && (n < -99 || n > 999);
      })) {
        errors.push('Enter numbers between -99 and 999!');
      }

      if (errors.length > 0) {
        setError(errors.join('\n'));
        setInvalidValues(invalidSet);
        return;
      }

      setArray(values);
      if (onGenerate) onGenerate(values);
    } else {
      const arrSize = Number(size);
      if (!arrSize) {
        setArray(fallbackArray);
        if (onGenerate) onGenerate(fallbackArray);
        return;
      }

      const min = -99;
      const max = 999;
      const newArray = Array(arrSize).fill(0).map(() => Math.floor(Math.random() * (max - min + 1)) + min);
      setArray(newArray);
      if (onGenerate) onGenerate(newArray);
    }
  };

  const ensureArrayOrFallback = () => {
    if (array.length === 0) {
      setArray(fallbackArray);
      if (onGenerate) onGenerate(fallbackArray);
      return fallbackArray;
    }
    return array;
  };

  // Example for sort button
  const handleBubbleSort = () => {
    const arr = ensureArrayOrFallback();
    // call your sort function here using arr
  };

  return (
    <div className="p-4 md:p-8 mt-8 w-full max-w-4xl relative">
      <div className="flex gap-2 mb-8 justify-center">
        {['custom', 'random'].map((m) => (
          <button
            key={m}
            onClick={() => handleModeChange(m)}
            className={`
              text-base sm:text-lg font-bold py-3 px-4 sm:px-8 border-none cursor-pointer outline-none transition-all duration-300
              transform hover:scale-105 hover:shadow-lg relative overflow-hidden
              ${mode === m
                ? 'bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white shadow-lg'
                : 'bg-[#23223a]/80 backdrop-blur-sm text-[#bdbdbd] hover:bg-[#2a2940]/80'
              }
              ${m === 'custom' ? 'rounded-l-2xl' : 'rounded-r-2xl'}
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
            <span className="relative z-10">
              {m === 'custom' ? 'Custom Array' : 'Random Array'}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-5 mb-8 justify-center">
        {mode === 'random' && (
          <>
            <span className="text-white text-lg sm:text-xl font-semibold">Array Size:</span>
            <input
              type="text"
              value={size}
              onChange={handleSizeChange}
              className="bg-[#23223a]/80 backdrop-blur-sm text-white border border-gray-600/50 rounded-xl py-3 px-5 text-lg w-16 outline-none text-center focus:ring-2 focus:ring-purple-500 transition-all duration-300"
            />
          </>
        )}

        {mode === 'custom' && (
          <div className="relative w-full max-w-xs sm:w-56">
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="e.g. 5, 8, 12, 7, ..."
              className={`bg-[#23223a]/80 backdrop-blur-sm text-white border ${
                error ? 'border-red-400' : 'border-gray-600/50'
              } rounded-xl py-3 px-8 text-base sm:text-lg w-full outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400`}
            />
            {error && (
              <div className="absolute top-full left-0 mt-1 w-full flex flex-wrap text-sm text-red-400 font-medium">
                {input.split(',').map((val, i) => {
                  const trimmed = val.trim();
                  return (
                    <span
                      key={i}
                      className={`mr-2 ${
                        invalidValues.has(trimmed) ? 'text-red-500 font-semibold' : 'text-white'
                      }`}
                    >
                      {trimmed}
                      {i !== input.split(',').length - 1 ? ',' : ''}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <button
          onClick={handleGenerate}
          className="bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white border-none rounded-xl py-3 px-10 font-bold text-lg cursor-pointer outline-none sm:ml-2 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
          <span className="relative z-10">Generate</span>
        </button>
      </div>

      {error && (
        <div className="text-red-400 text-center font-semibold mb-4 whitespace-pre-line">
          {error}
        </div>
      )}

      {showDeclareMsg && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-red-500 text-white text-sm px-4 py-2 rounded shadow-lg z-50">
          Declare array first!
        </div>
      )}

      <div className="flex justify-center gap-2 sm:gap-4 mt-8 flex-wrap">
        {array.length > 0
          ? array.map((val, idx) => (
              <ArrayBox key={idx} value={val} index={idx} prefix="i" />
            ))
          : Array.from({ length: 5 }).map((_, idx) => (
              <ArrayBox key={idx} value={''} index={idx} prefix="i" />
            ))}
      </div>
    </div>
  );
}
