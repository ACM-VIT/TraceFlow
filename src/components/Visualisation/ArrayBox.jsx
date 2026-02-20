import React from 'react';
import BoxColors from './BoxColors';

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
  isMinIndex = false,
  isFoundNewMin = false,
  isOuterLoop = false,
  jIndex
}) {
  const getBoxStyle = () => {
    if (isSortedComplete) return BoxColors.sortedComplete;
    if (isFound) return BoxColors.found;
    if (isPivot) return isPivotPlaced ? BoxColors.pivotPlaced : BoxColors.pivot;
    if (isSwapping) return BoxColors.swapping;
    if (isFoundNewMin) return BoxColors.foundNewMin;
    if (isMinIndex) return BoxColors.minIndex;
    if (isOuterLoop) return BoxColors.outerLoop;
    if (isActive) return BoxColors.active;
    if (isComparing) return BoxColors.comparing;
    if (isLeft) return BoxColors.left;
    if (isRight) return BoxColors.right;
    return BoxColors.default;
  };

  return (
    <div className="flex flex-col items-center w-20 font-[Poppins]">
      <div className="mb-2 text-white font-semibold text-sm">
        {prefix}={index}
      </div>

      <div
        id={`${prefix}-${index}`}
        className={`
          w-[72px] h-[72px] rounded-[20%] flex items-center justify-center 
          font-bold text-2xl border transition-all duration-300
          ${getBoxStyle()}
        `}
      >
        {value}
      </div>
      {jIndex !== undefined && (
        <div className="mt-2 text-blue-400 font-semibold text-sm">j={jIndex}</div>
      )}
    </div>
  );
}