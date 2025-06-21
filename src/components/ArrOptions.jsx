"use client"

import { useState } from "react"

export default function ArrayOptions() {
  const [showSort, setShowSort] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  const toggleOptions = (type) => {
    if (type === "sort") {
      setShowSort(!showSort)
      setShowSearch(false)
    } else {
      setShowSearch(!showSearch)
      setShowSort(false)
    }
  }

  const sortOptions = [
    { label: "Bubble Sort", top: "4vh", left: "-32vh", tx: "-32vh", ty: "-14vh", delay: "0ms" },
    { label: "Selection Sort", top: "-7vh", left: "-35vh", tx: "-34vh", ty: "-7vh", delay: "50ms" },
    { label: "Merge Sort", top: "10vh", left: "-38vh", tx: "-36vh", ty: "0vh", delay: "100ms" },
    { label: "Quick Sort", top: "13vh", left: "-35vh", tx: "-34vh", ty: "7vh", delay: "150ms" },
    { label: "Insertion Sort", top: "16vh", left: "-32vh", tx: "-32vh", ty: "14vh", delay: "200ms" },
  ]

  const searchOptions = [
    { label: "Linear Search", top: "6vh", right: "-32vh", tx: "32vh", ty: "-7vh", delay: "0ms" },
    { label: "Binary Search", top: "11vh", right: "-32vh", tx: "32vh", ty: "7vh", delay: "100ms" },
  ]

  return (
    <div className="min-h-screen bg-[#0C0C1A] relative overflow-hidden px-4">
      {/* Main Buttons */}
      <div className="relative mt-[10vh] flex flex-col items-center justify-center gap-6 lg:flex-row lg:h-[60vh] lg:gap-[20vh] sm:text-[2.6vh]">
        {/* Sort Section */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => toggleOptions("sort")}
            className="w-[60vw] max-w-[20vh] h-[8vh] bg-gradient-to-b from-[#6631d780] to-[#201546cc] text-white font-medium text-sm sm:text-[1.6vh] md:text-[1.8vh] lg:text-[2.2vh] md:text-lg lg:text-xl rounded-[3vh] border-none cursor-pointer transition-transform duration-150 active:scale-[0.92] active:shadow-[0_3vh_8vh_rgba(0,0,0,0.3)] hover:shadow-lg"
          >
            Sort Array
          </button>

          {/* Mobile Sort Options */}
          <div className={`mt-4 flex-col items-center gap-3 lg:hidden transition-opacity duration-300 ${showSort ? "flex opacity-100" : "hidden opacity-0"}`}>
            {sortOptions.map(({ label }) => (
              <button
                key={label}
                className="w-[60vw] max-w-[24vh] h-[7vh] border-[0.3vh] border-white/20 rounded-full text-white bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] text-sm sm:text-[1.5vh] font-medium"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Section */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => toggleOptions("search")}
            className="w-[60vw] max-w-[20vh] h-[8vh] bg-gradient-to-b from-[#6631d780] to-[#201546cc] text-white font-medium text-sm sm:text-[1.6vh] md:text-[1.8vh] lg:text-[2.2vh] md:text-lg lg:text-xl rounded-[3vh] border-none cursor-pointer transition-transform duration-150 active:scale-[0.92] active:shadow-[0_3vh_8vh_rgba(0,0,0,0.3)] hover:shadow-lg"
          >
            Search Element
          </button>

          {/* Mobile Search Options */}
          <div className={`mt-4 flex-col items-center gap-3 lg:hidden transition-opacity duration-300 ${showSearch ? "flex opacity-100" : "hidden opacity-0"}`}>
            {searchOptions.map(({ label }) => (
              <button
                key={label}
                className="w-[60vw] max-w-[24vh] h-[7vh] border-[0.3vh] border-white/20 rounded-full text-white bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] text-sm sm:text-[1.5vh] font-medium"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Sort Options */}
      <div className={`hidden lg:block absolute top-[38vh] left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${showSort ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="relative">
          {[
            { label: "Bubble Sort", top: "-20vh", left: "-39vh" },
            { label: "Selection Sort", top: "-11vh", left: "-46vh" },
            { label: "Merge Sort", top: "-2vh", left: "-53vh" },
            { label: "Quick Sort", top: "7vh", left: "-46vh" },
            { label: "Insertion Sort", top: "16vh", left: "-39vh" },
          ].map(({ label, top, left }, index) => (
            <button
              key={label}
              style={{ position: "absolute", top, left, transitionDelay: `${index * 50}ms` }}
              className={`w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-full text-white 
                bg-[linear-gradient(179deg,rgba(33,33,46,0.7)_0.83%,rgba(104,104,148,0.5)_212.71%)] 
                text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium
                ${showSort ? "opacity-100 scale-[1]" : "opacity-0 translate-x-[4vh]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Search Options */}
      <div className={`hidden lg:block absolute top-[38vh] left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${showSearch ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="relative">
          {[
            { label: "Linear Search", top: "-11vh", left: "30vh" },
            { label: "Binary Search", top: "7vh", left: "30vh" },
          ].map(({ label, top, left }, index) => (
            <button
              key={label}
              style={{ position: "absolute", top, left, transitionDelay: `${index * 50}ms` }}
              className={`w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-full text-white 
                bg-[linear-gradient(179deg,rgba(33,33,46,0.7)_0.83%,rgba(104,104,148,0.5)_212.71%)] 
                text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium
                ${showSearch ? "opacity-100 scale-[1]" : "opacity-0 translate-x-[4vh]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
