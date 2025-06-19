"use client"

import { useState } from "react"

export default function ArrOptions() {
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

  return (
    <div className="min-h-screen bg-[#0C0C1A] relative overflow-hidden">
      {/* Main Buttons Container */}
      <div className="relative h-[60vh] mt-[20vh] flex justify-center items-center gap-[20vh]">
        <button
          onClick={() => toggleOptions("sort")}
          className="bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white font-poppins font-medium text-[125%] sm:text-[130%] md:text-[150%] px-[3%] py-[1.2%] rounded-full transition duration-300 active:scale-95 active:shadow-inner cursor-pointer opacity-80 hover:opacity-100 hover:shadow-md hover:shadow-[#6D35E5] hover:scale-105"        >
          Sort Array
        </button>
        <button
          onClick={() => toggleOptions("search")}
          className="bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white font-poppins font-medium text-[125%] sm:text-[130%] md:text-[150%] px-[3%] py-[1.2%] rounded-full transition duration-300 active:scale-95 active:shadow-inner cursor-pointer opacity-80 hover:opacity-100 hover:shadow-md hover:shadow-[#6D35E5] hover:scale-105"        >
          Search Element
        </button>
      </div>

      {/* Sort Options */}
      <div
        className={`absolute top-[38vh] left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${
          showSort ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="relative">
    <button
      className={`absolute w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-[3vh] text-white 
      bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
      text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium ${
        showSort ? "opacity-100 sort-btn-1" : "opacity-0 translate-x-[4vh]"
      }`}
      style={{ top: "4.5vh", left: "-16vh" }}
    >
      Bubble Sort
    </button>

    <button
      className={`absolute w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-[3vh] text-white 
      bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
      text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium ${
        showSort ? "opacity-100 sort-btn-2" : "opacity-0 translate-x-[4vh]"
      }`}
      style={{ top: "6.4vh", left: "-21vh" }}
    >
      Selection Sort
    </button>

    <button
      className={`absolute w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-[3vh] text-white 
      bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
      text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium ${
        showSort ? "opacity-100 sort-btn-3" : "opacity-0 translate-x-[4vh]"
      }`}
      style={{ top: "9.3vh", left: "-26vh" }}
    >
      Merge Sort
    </button>

    <button
      className={`absolute w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-[3vh] text-white 
      bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
      text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium ${
        showSort ? "opacity-100 sort-btn-4" : "opacity-0 translate-x-[4vh]"
      }`}
      style={{ top: "11.3vh", left: "-21vh" }}
    >
      Quick Sort
    </button>

    <button
      className={`absolute w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-[3vh] text-white 
      bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
      text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium ${
        showSort ? "opacity-100 sort-btn-5" : "opacity-0 translate-x-[4vh]"
      }`}
      style={{ top: "13.1vh", left: "-16vh" }}
    >
      Insertion Sort
    </button>
  </div>
</div>
      {/* Search Options */}
      <div
        className={`absolute top-[38vh] left-1/2 transform -translate-x-1/2 transition-opacity duration-300 ${
          showSearch ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
<div className="relative">
  <button
    className={`absolute w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-[3vh] text-white 
    bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
    text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium ${
      showSearch ? "opacity-100 search-btn-1" : "opacity-0 translate-x-[4vh]"
    }`}
    style={{ top: "6.4vh", right: "-21vh" }}
  >
    Linear Search
  </button>

  <button
    className={`absolute w-[18vh] h-[7vh] border-[0.4vh] border-white/20 rounded-[3vh] text-white 
    bg-[linear-gradient(179deg,rgba(33,33,46,0.6)_0.83%,rgba(104,104,148,0.6)_212.71%)] 
    text-sm cursor-pointer transition-all duration-400 ease-out text-center leading-[3.6vh] font-medium ${
      showSearch ? "opacity-100 search-btn-2" : "opacity-0 translate-x-[4vh]"
    }`}
    style={{ top: "11.3vh", right: "-21vh" }}
  >
    Binary Search
  </button>
</div>

      </div>

      <style jsx>{`
        .sort-btn-1 {
          transform: translate(-31vh, -15vh) scale(1);
          transition-delay: 0s;
        }
        .sort-btn-2 {
          transform: translate(-35vh, -7vh) scale(1);
          transition-delay: 0.05s;
        }
        .sort-btn-3 {
          transform: translate(-37vh, 0vh) scale(1);
          transition-delay: 0.1s;
        }
        .sort-btn-4 {
          transform: translate(-35vh, 7vh) scale(1);
          transition-delay: 0.15s;
        }
        .sort-btn-5 {
          transform: translate(-31vh, 15vh) scale(1);
          transition-delay: 0.2s;
        }
        
        .search-btn-1 {
          transform: translate(31vh, -7vh) scale(1);
          transition-delay: 0s;
        }
        .search-btn-2 {
          transform: translate(31vh, 7vh) scale(1);
          transition-delay: 0.1s;
        }
      `}</style>
    </div>
  )
}