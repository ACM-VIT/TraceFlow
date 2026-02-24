import React, { useState } from 'react';

export default function ArrOptions({ onAlgorithmSelect, onSearchValueChange }) {
  const [showSort, setShowSort] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);

  const toggleOptions = (type) => {
    if (type === "sort") {
      setShowSort(!showSort);
      setShowSearch(false);
    } else {
      setShowSearch(!showSearch);
      setShowSort(false);
    }
  };

  const handleAlgorithmClick = (algorithmId, algorithmName, needsSearch = false) => {
    const algorithm = {
      id: algorithmId,
      name: algorithmName,
      needsSearch: needsSearch
    };

    setSelectedAlgorithm(algorithm);
    onAlgorithmSelect(algorithm);
    if (!needsSearch) {
      setSearchValue("");
      onSearchValueChange("");
    }
  };

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearchValueChange(value);
  };

  const sortOptions = [
    { label: "Bubble Sort", id: "bubble", delay: "delay-0" },
    { label: "Selection Sort", id: "selection", delay: "delay-100" },
    { label: "Merge Sort", id: "merge", delay: "delay-200" },
    { label: "Quick Sort", id: "quick", delay: "delay-300" },
    { label: "Insertion Sort", id: "insertion", delay: "delay-400" },
  ];

  const searchOptions = [
    { label: "Linear Search", id: "linear", delay: "delay-0" },
    { label: "Binary Search", id: "binary", delay: "delay-150" },
  ];

  const getButtonStyle = (algorithmId) => {
    const isSelected = selectedAlgorithm?.id === algorithmId;
    return isSelected
      ? "bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg border-purple-400"
      : "bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] border-white/20";
  };

  return (
   <div className="relative px-4 min-h-[56vh]">
      <div className="relative mt-[4vh] flex flex-col lg:flex-row items-start justify-center gap-10 sm:text-[2.6vh]">
        <div className="flex flex-col items-center w-full lg:w-auto group">
          <button
            onClick={() => toggleOptions("sort")}
            className="w-[60vw] max-w-[24vh] h-[8vh] bg-gradient-to-b from-[#6631d780] to-[#201546cc] text-white font-medium text-sm sm:text-[1.6vh] md:text-[1.8vh] lg:text-[2.2vh] md:text-lg lg:text-xl rounded-[3vh] border-none cursor-pointer transition-transform duration-150 active:scale-[0.92] hover:shadow-lg"
          >
            Sort Array
          </button>

          <div className={`transition-all duration-500 ease-in-out overflow-hidden ${showSort ? "mt-4" : "h-0"}`}>
            <div className={`flex flex-col items-center gap-3 transition-all duration-300 ${showSort ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
              {sortOptions.map(({ label, id, delay }) => (
                <button
                  key={label}
                  onClick={() => handleAlgorithmClick(id, label, false)}
                  className={`w-[60vw] max-w-[24vh] h-[7vh] border-[0.3vh] rounded-full text-white 
                  text-sm sm:text-[1.5vh] font-medium transform transition-all duration-500 ease-out hover:shadow-[0_0_8px_#6E6EA1] ${getButtonStyle(id)} ${showSort ? `opacity-100 scale-100 translate-y-0 ${delay}` : "opacity-0 scale-90 -translate-y-3"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="flex flex-col items-center w-full lg:w-auto group">
          <button
            onClick={() => toggleOptions("search")}
            className="w-[60vw] max-w-[24vh] h-[8vh] bg-gradient-to-b from-[#6631d780] to-[#201546cc] text-white font-medium text-sm sm:text-[1.6vh] md:text-[1.8vh] lg:text-[2.2vh] md:text-lg lg:text-xl rounded-[3vh] border-none cursor-pointer transition-transform duration-150 active:scale-[0.92] hover:shadow-lg"
          >
            Search Element
          </button>
         <div className={`transition-all duration-500 ease-in-out overflow-hidden ${showSearch ? "mt-4" : "h-0"}`}>
            <div className={`flex flex-col items-center gap-3 transition-all duration-300 ${showSearch ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
              {searchOptions.map(({ label, id, delay }) => (
                <button
                  key={label}
                  onClick={() => handleAlgorithmClick(id, label, true)}
                  className={`w-[60vw] max-w-[24vh] h-[7vh] border-[0.3vh] rounded-full text-white 
                  text-sm sm:text-[1.5vh] font-medium transform transition-all duration-500 ease-out hover:shadow-[0_0_8px_#6E6EA1] ${getButtonStyle(id)} ${showSearch ? `opacity-100 scale-100 translate-y-0 ${delay}` : "opacity-0 scale-90 -translate-y-3"}`}
                >
                  {label}
                </button>
              ))}
              {showSearch && selectedAlgorithm?.needsSearch && (
                <div className="flex justify-center items-center mt-1 w-full min-h-[10vh]">
                  <input
                    type="number"
                    pattern="[0-9]*"
                    value={searchValue}
                    onChange={handleSearchInputChange}
                    placeholder="Search Value"
                    className="z-20 w-40 h-[5vh] mb-5 border-2 text-center border-white/20 rounded-2xl px-5 pb-0.3 text-white bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] focus:outline-none focus:ring-2 focus:ring-[#6E6EA1] transition-all duration-300 hover:shadow-[0_0_8px_#6E6EA1] md:placeholder:text-base placeholder:text-s [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}