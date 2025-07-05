import React, { useState } from 'react';

const operations = [
  { id: 'push', name: 'Push', description: 'Add element to top' },
  { id: 'pop', name: 'Pop', description: 'Remove top element' }
];

export default function StackOptions({ onOperationSelect, onValueChange, onCapacityChange }) {
  const [inputValue, setInputValue] = useState('');
  const [capacity, setCapacity] = useState('');
  const [selectedOperation, setSelectedOperation] = useState(null);

  const handleOperationSelect = (operation) => {
    if (operation.id === 'push' && inputValue.trim() === '') return; // require value
    setSelectedOperation(operation.id);
    onOperationSelect(operation);

  };

  const handleValueChange = (value) => {
    setInputValue(value);
    onValueChange(value);
  };

  const handleCapacityInput = (value) => {
    const numeric = value.replace(/[^0-9]/g, '');
    setCapacity(numeric);
  };

  const confirmCapacity = () => {
    const num = Number(capacity);
    if (!Number.isNaN(num) && num > 0) {
      if (onCapacityChange) onCapacityChange(num);
    }
  };
  return (
    <div className="backdrop-blur-sm rounded-xl p-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-300">Capacity:</label>
          <input
            type="text"
            value={capacity}
            onChange={(e) => handleCapacityInput(e.target.value)}
            placeholder="Max size"
            className="bg-[#2a2940]/80 backdrop-blur-sm text-white border border-gray-600/50 rounded-xl py-3 px-6 text-base sm:text-lg w-24 outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400"
          />
          <button
            className="ml-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 disabled:opacity-40"
            onClick={confirmCapacity}
            disabled={!capacity}
          >
            Set
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-300">Value:</label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => handleValueChange(e.target.value)}
            placeholder="Enter value"
            className="bg-[#2a2940]/80 backdrop-blur-sm text-white border border-gray-600/50 rounded-xl py-3 px-6 text-base sm:text-lg w-32 outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {/* Render operation buttons without index numbers */}
          {operations.map((op) => (
            // Disable Push button if no value entered

            <button
              key={op.id}
              onClick={() => handleOperationSelect(op)}
              className={`
                text-base sm:text-lg font-bold py-3 px-6 border-none cursor-pointer outline-none transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative overflow-hidden
                ${selectedOperation === op.id
                  ? 'bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white shadow-lg'
                  : 'bg-[#23223a]/80 backdrop-blur-sm text-[#bdbdbd] hover:bg-[#2a2940]/80'}
                ${op.id === 'push' ? 'rounded-l-2xl' : 'rounded-r-2xl'}
                ${op.id === 'push' && inputValue.trim() === '' ? 'opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none' : ''}
              `} disabled={op.id==='push' && inputValue.trim()===''}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
              <span className="relative z-10">{op.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
