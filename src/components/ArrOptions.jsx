"use client"

import { useState } from "react"

export default function ArrayOptions() {
  const [showSort, setShowSort] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [searchValue, setSearchValue] = useState("")

  const toggleOptions = (type) => {
    if (type === "sort") {
      setShowSort(!showSort)
      setShowSearch(false)
    } else {
      setShowSearch(!showSearch)
      setShowSort(false)
    }
  }

  const desktopSortOptions = [
    { label: "Bubble Sort", top: "-top-[20vh]", left: "left-[-39vh]", delay: "delay-[0ms]" },
    { label: "Selection Sort", top: "-top-[11vh]", left: "left-[-46vh]", delay: "delay-[50ms]" },
    { label: "Merge Sort", top: "-top-[2vh]", left: "left-[-53vh]", delay: "delay-[100ms]" },
    { label: "Quick Sort", top: "top-[7vh]", left: "left-[-46vh]", delay: "delay-[150ms]" },
    { label: "Insertion Sort", top: "top-[16vh]", left: "left-[-39vh]", delay: "delay-[200ms]" },
  ]

  const desktopSearchOptions = [
    { label: "Linear Search", top: "-top-[11vh]", left: "left-[30vh]", delay: "delay-[0ms]" },
    { label: "Binary Search", top: "top-[7vh]", left: "left-[30vh]", delay: "delay-[50ms]" },
  ]

  const mobileSortOptions = [
    { label: "Bubble Sort", delay: "delay-0" },
    { label: "Selection Sort", delay: "delay-100" },
    { label: "Merge Sort", delay: "delay-200" },
    { label: "Quick Sort", delay: "delay-300" },
    { label: "Insertion Sort", delay: "delay-400" },
  ]

  const mobileSearchOptions = [
    { label: "Linear Search", delay: "delay-0" },
    { label: "Binary Search", delay: "delay-150" },
  ]

  return (
    <div className="relative px-4">
      <div className={`relative mt-[10vh] flex flex-col items-center justify-center gap-10 lg:flex-row lg:h-[60vh] lg:gap-[20vh] sm:text-[2.6vh]`}>
        {/* Sort Section */}
        <div className="flex flex-col items-center w-full lg:w-auto group">
          <button
            onClick={() => toggleOptions("sort")}
            className="w-[60vw] max-w-[20vh] h-[8vh] bg-gradient-to-b from-[#6631d780] to-[#201546cc] text-white font-medium text-sm sm:text-[1.6vh] md:text-[1.8vh] lg:text-[2.2vh] md:text-lg lg:text-xl rounded-[3vh] border-none cursor-pointer transition-transform duration-150 active:scale-[0.92] hover:shadow-lg"
          >
            Sort Array
          </button>

          {/* Mobile Sort Options */}
          <div className={`transition-all duration-500 ease-in-out overflow-hidden lg:hidden ${showSort ? "mt-4" : "h-0"}`}>
            <div className={`flex flex-col items-center gap-3 transition-all duration-300 ${showSort ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
              {mobileSortOptions.map(({ label, delay }, index) => (
                <button
                  key={label}
                  className={`w-[60vw] max-w-[24vh] h-[7vh] border-[0.3vh] border-white/20 rounded-full text-white 
                  bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
                  text-sm sm:text-[1.5vh] font-medium transform transition-all duration-500 ease-out hover:shadow-[0_0_8px_#6E6EA1] ${showSort ? `opacity-100 scale-100 translate-y-0 ${delay}` : "opacity-0 scale-90 -translate-y-3"}`}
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
              {mobileSearchOptions.map(({ label, delay }) => (
                <button
                  key={label}
                  className={`w-[60vw] max-w-[24vh] h-[7vh] border-[0.3vh] border-white/20 rounded-full text-white 
                  bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
                  text-sm sm:text-[1.5vh] font-medium transform transition-all duration-500 ease-out hover:shadow-[0_0_8px_#6E6EA1] ${showSearch ? `opacity-100 scale-100 translate-y-0 ${delay}` : "opacity-0 scale-90 -translate-y-3"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Search Element */}
      {showSearch && (
        <div className="flex justify-center mt-8 md:-mt-16 w-full">
          <input
            type="number"
            pattern="[0-9]*"
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            placeholder="Search Value"
            className="z-20 w-48 h-12 border-2 md:border-1/2 border-white/20 rounded-full text-white bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] text-md md:text-sm px-6 focus:outline-none focus:ring-2 focus:ring-[#6E6EA1] transition-all duration-300 hover:shadow-[0_0_8px_#6E6EA1]"
          />
        </div>
      )}
      <div className={`hidden lg:block absolute top-[38vh] left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${showSort ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="relative">
          {desktopSortOptions.map(({ label, top, left, delay }) => (
            <button
              key={label}
              className={`absolute ${top} ${left} w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-full text-white 
              bg-[linear-gradient(179deg,rgba(33,33,46,0.7)_0.83%,rgba(104,104,148,0.5)_212.71%)] 
              text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] hover:shadow-[0_0_8px_#6E6EA1] font-medium ${delay} ${showSort ? "opacity-100 scale-[1]" : "opacity-0 translate-x-[4vh]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Search Options */}
      <div className={`hidden lg:block absolute top-[38vh] left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${showSearch ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="relative">
          {desktopSearchOptions.map(({ label, top, left, delay }) => (
            <button
              key={label}
              className={`absolute ${top} ${left} w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-full text-white 
              bg-[linear-gradient(179deg,rgba(33,33,46,0.7)_0.83%,rgba(104,104,148,0.5)_212.71%)] 
              text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium
              hover:shadow-[0_0_8px_#6E6EA1] ${delay} ${showSearch ? "opacity-100 scale-[1]" : "opacity-0 translate-x-[4vh]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}