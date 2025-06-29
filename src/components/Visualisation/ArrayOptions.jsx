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

  const desktopSortOptions = [
    { label: "Bubble Sort", id: "bubble", top: "-top-[20vh]", left: "left-[-39vh]", delay: "delay-[0ms]" },
    { label: "Selection Sort", id: "selection", top: "-top-[11vh]", left: "left-[-46vh]", delay: "delay-[50ms]" },
    { label: "Merge Sort", id: "merge", top: "-top-[2vh]", left: "left-[-53vh]", delay: "delay-[100ms]" },
    { label: "Quick Sort", id: "quick", top: "top-[7vh]", left: "left-[-46vh]", delay: "delay-[150ms]" },
    { label: "Insertion Sort", id: "insertion", top: "top-[16vh]", left: "left-[-39vh]", delay: "delay-[200ms]" },
  ];

  const desktopSearchOptions = [
    { label: "Linear Search", id: "linear", top: "-top-[11vh]", left: "left-[30vh]", delay: "delay-[0ms]" },
    { label: "Binary Search", id: "binary", top: "top-[7vh]", left: "left-[30vh]", delay: "delay-[50ms]" },
  ];

  const mobileSortOptions = [
    { label: "Bubble Sort", id: "bubble", delay: "delay-0" },
    { label: "Selection Sort", id: "selection", delay: "delay-100" },
    { label: "Merge Sort", id: "merge", delay: "delay-200" },
    { label: "Quick Sort", id: "quick", delay: "delay-300" },
    { label: "Insertion Sort", id: "insertion", delay: "delay-400" },
  ];

  const mobileSearchOptions = [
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
    <div className="relative px-4">
      <div className={`relative mt-[10vh] flex flex-col items-center justify-center gap-10 lg:flex-row lg:h-[60vh] lg:gap-[20vh] sm:text-[2.6vh]`}>
        <div className="flex flex-col items-center w-full lg:w-auto group">
          <button
            onClick={() => toggleOptions("sort")}
            className="w-[60vw] max-w-[20vh] h-[8vh] bg-gradient-to-b from-[#6631d780] to-[#201546cc] text-white font-medium text-sm sm:text-[1.6vh] md:text-[1.8vh] lg:text-[2.2vh] md:text-lg lg:text-xl rounded-[3vh] border-none cursor-pointer transition-transform duration-150 active:scale-[0.92] hover:shadow-lg"
          >
            Sort Array
          </button>

          <div className={`transition-all duration-500 ease-in-out overflow-hidden lg:hidden ${showSort ? "mt-4" : "h-0"}`}>
            <div className={`flex flex-col items-center gap-3 transition-all duration-300 ${showSort ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
              {mobileSortOptions.map(({ label, id, delay }, index) => (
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
            className="w-[60vw] max-w-[20vh] h-[8vh] bg-gradient-to-b from-[#6631d780] to-[#201546cc] text-white font-medium text-sm sm:text-[1.6vh] md:text-[1.8vh] lg:text-[2.2vh] md:text-lg lg:text-xl rounded-[3vh] border-none cursor-pointer transition-transform duration-150 active:scale-[0.92] hover:shadow-lg"
          >
            Search Element
          </button>

          {/* Mobile Search Options */}
          <div className={`transition-all duration-500 ease-in-out overflow-hidden lg:hidden ${showSearch ? "mt-4" : "h-0"}`}>
            <div className={`flex flex-col items-center gap-3 transition-all duration-300 ${showSearch ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
              {mobileSearchOptions.map(({ label, id, delay }) => (
                <button
                  key={label}
                  onClick={() => handleAlgorithmClick(id, label, true)}
                  className={`w-[60vw] max-w-[24vh] h-[7vh] border-[0.3vh] rounded-full text-white 
                  text-sm sm:text-[1.5vh] font-medium transform transition-all duration-500 ease-out hover:shadow-[0_0_8px_#6E6EA1] ${getButtonStyle(id)} ${showSearch ? `opacity-100 scale-100 translate-y-0 ${delay}` : "opacity-0 scale-90 -translate-y-3"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Search Input */}
      {showSearch && selectedAlgorithm?.needsSearch && (
        <div className="flex justify-center mt-8 md:-mt-16 w-full">
          <input
            type="number"
            pattern="[0-9]*"
            value={searchValue}
            onChange={handleSearchInputChange}
            placeholder="Search Value"
            className="z-20 w-48 h-12 border-2 md:border-1/2 border-white/20 rounded-full text-white bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] text-md md:text-sm px-6 focus:outline-none focus:ring-2 focus:ring-[#6E6EA1] transition-all duration-300 hover:shadow-[0_0_8px_#6E6EA1] placeholder-gray-400"
          />
        </div>
      )}

      {/* Desktop Sort Options */}
      <div className={`hidden lg:block absolute top-[38vh] left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${showSort ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="relative">
          {desktopSortOptions.map(({ label, id, top, left, delay }) => (
            <button
              key={label}
              onClick={() => handleAlgorithmClick(id, label, false)}
              className={`absolute ${top} ${left} w-[18vh] h-[7vh] border-[0.4vh] rounded-full text-white 
              text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] hover:shadow-[0_0_8px_#6E6EA1] font-medium ${delay} ${getButtonStyle(id)} ${showSort ? "opacity-100 scale-[1]" : "opacity-0 translate-x-[4vh]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Search Options */}
      <div className={`hidden lg:block absolute top-[38vh] left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${showSearch ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="relative">
          {desktopSearchOptions.map(({ label, id, top, left, delay }) => (
            <button
              key={label}
              onClick={() => handleAlgorithmClick(id, label, true)}
              className={`absolute ${top} ${left} w-[18vh] h-[7vh] border-[0.4vh] rounded-full text-white 
              text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium
              hover:shadow-[0_0_8px_#6E6EA1] ${delay} ${getButtonStyle(id)} ${showSearch ? "opacity-100 scale-[1]" : "opacity-0 translate-x-[4vh]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}