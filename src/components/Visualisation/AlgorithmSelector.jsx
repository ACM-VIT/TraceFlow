import React, { useState } from 'react';

export default function AlgorithmSelector({ onAlgorithmSelect, onSearchValueChange }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);

  const algorithms = {
    sort: [
      { id: 'bubble', name: 'Bubble sort', needsSearch: false },
      { id: 'selection', name: 'Selection sort', needsSearch: false },
      { id: 'merge', name: 'Merge sort', needsSearch: false },
      { id: 'quick', name: 'Quick sort', needsSearch: false },
      { id: 'insertion', name: 'Insertion sort', needsSearch: false }
    ],
    search: [
      { id: 'linear', name: 'Linear search', needsSearch: true },
      { id: 'binary', name: 'Binary search', needsSearch: true }
    ]
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSelectedAlgorithm(null);
    setShowSearchInput(false);
    setSearchValue('');
    onSearchValueChange('');
    onAlgorithmSelect(null);
  };

  const handleAlgorithmClick = (algorithm) => {
    setSelectedAlgorithm(algorithm);
    setShowSearchInput(algorithm.needsSearch);
    if (!algorithm.needsSearch) {
      setSearchValue('');
      onSearchValueChange('');
    }
    onAlgorithmSelect(algorithm);
  };

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearchValueChange(value);
  };

  return (
    <div className="p-6 w-full max-w-4xl relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => handleCategoryClick('sort')}
            className={`
              py-3 px-8 rounded-xl font-bold text-lg transition-all duration-300
              transform hover:scale-105 hover:shadow-lg relative overflow-hidden
              ${selectedCategory === 'sort'
                ? 'bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white shadow-lg'
                : 'bg-[#23223a]/80 backdrop-blur-sm text-[#bdbdbd] hover:bg-[#2a2940]/80'
              }
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
            <span className="relative z-10">Sort Array</span>
          </button>
          <button
            onClick={() => handleCategoryClick('search')}
            className={`
              py-3 px-8 rounded-xl font-bold text-lg transition-all duration-300
              transform hover:scale-105 hover:shadow-lg relative overflow-hidden
              ${selectedCategory === 'search'
                ? 'bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white shadow-lg'
                : 'bg-[#23223a]/80 backdrop-blur-sm text-[#bdbdbd] hover:bg-[#2a2940]/80'
              }
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
            <span className="relative z-10">Search Element</span>
          </button>
        </div>

        {selectedCategory && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6 animate-fadeIn">
            {algorithms[selectedCategory].map((algo) => (
              <button
                key={algo.id}
                onClick={() => handleAlgorithmClick(algo)}
                className={`
                  py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300
                  transform hover:scale-105 hover:shadow-lg relative overflow-hidden
                  ${selectedAlgorithm?.id === algo.id 
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' 
                    : 'bg-[#23223a]/80 backdrop-blur-sm text-[#bdbdbd] hover:bg-[#2a2940]/80'
                  }
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
                <span className="relative z-10">{algo.name}</span>
              </button>
            ))}
          </div>
        )}
        {showSearchInput && (
          <div className="mt-6 flex justify-center animate-fadeIn">
            <div className="flex items-center gap-4">
              <label className="text-white text-lg font-semibold">Search for:</label>
              <input
                type="number"
                value={searchValue}
                onChange={handleSearchInputChange}
                placeholder="Enter element to search"
                className="bg-[#23223a]/80 backdrop-blur-sm text-white border border-gray-600/50 rounded-xl py-3 px-6 text-lg outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}