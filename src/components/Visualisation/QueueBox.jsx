import React from 'react';

export default function ArrayBox({
  value,
  index,
  prefix = "i",
  isActive = false,
  isComparing = false,
  isFound = false,
  isPivot = false,
  isPivotPlaced = false,
  isSwapping = false,
  isLeft = false,
  isRight = false,
  isSortedComplete = false,
  jIndex
}) {
  const getBoxStyle = () => {
    if (isSortedComplete) return 'bg-green-500 text-white border-green-400';
    if (isFound) return 'bg-green-500 text-white border-green-400';
    if (isPivot) {
      if (isPivotPlaced) return 'bg-green-500 text-white border-green-400';
      return 'bg-orange-500 text-white border-orange-400';
    }
    if (isSwapping) return 'bg-purple-500 text-white border-purple-400';
    if (isActive) return 'bg-red-500 text-white border-red-400';
    if (isComparing) return 'bg-yellow-500 text-black border-yellow-400';
    if (isLeft) return 'bg-blue-400 text-white border-blue-300';
    if (isRight) return 'bg-pink-400 text-white border-pink-300';
    return 'bg-[#212237] text-white border-[#746EE533]';
  };

  return (
    <div className="flex flex-col items-center w-20 font-[Poppins]">
      {index !== undefined && prefix !== undefined && (
        <div className="mb-2 text-white font-semibold text-sm">
          {prefix}={index}
        </div>
      )}

      <div
        id={`${prefix}-${index}`}
        className={`w-[72px] h-[72px] rounded-[20%] flex items-center justify-center 
          font-bold text-2xl border transition-all duration-300
          ${getBoxStyle()}`}
      >
        {value}
      </div>

      {jIndex !== undefined && (
        <div className="mt-2 text-blue-400 font-semibold text-sm"></div>
      )}
    </div>
  );
}
