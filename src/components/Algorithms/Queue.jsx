import React, { useEffect, useState } from 'react';
import ArrayBox from '../Visualisation/QueueBox.jsx';

export default function VisualizationArea({
  array,
  frontIndex = null,
  rearIndex = null,
  queueType = 'linear',
  useQueueSlots = false,
}) {
  const [displayArray, setDisplayArray] = useState(array);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    const nextCount = Array.isArray(array) ? array.filter(Boolean).length : 0;
    const prevCount = Array.isArray(displayArray) ? displayArray.filter(Boolean).length : 0;

    if (nextCount < prevCount) {
      // Element removed, mark it for removal animation
      const removedItem = displayArray.find((item) => item && !array.some((next) => next && next.id === item.id));
      if (removedItem) setRemovingId(removedItem.id);
      setDisplayArray(array);
    } else {
      // Enqueue or no change, update immediately
      setDisplayArray(array);
    }
  }, [array, displayArray]);

  useEffect(() => {
    if (removingId !== null) {
      // After animation duration, remove from displayArray and clear removingId
      const timeout = setTimeout(() => {
        if (!useQueueSlots) {
          setDisplayArray((prev) => prev.filter((item) => item.id !== removingId));
        }
        setRemovingId(null);
      }, 700); // match transition duration below

      return () => clearTimeout(timeout);
    }
  }, [removingId, useQueueSlots]);

  const nonNullItems = displayArray.filter(Boolean);
  const isQueueEmpty = nonNullItems.length === 0;
  const effectiveFrontIndex = frontIndex !== null ? frontIndex : 0;
  const effectiveRearIndex = rearIndex !== null ? rearIndex : (useQueueSlots ? 0 : displayArray.length - 1);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-0 min-h-[400px] overflow-visible">
        {displayArray.map((item, index) => {
          const isFront = index === effectiveFrontIndex;
          const isRear = index === effectiveRearIndex;
          const isFrontAndRear = isFront && isRear;
          const isEmptySlot = !item;

        const removingClasses =
          item?.id === removingId
            ? 'translate-y-20 opacity-0 transition-all duration-700 ease-in-out'
            : 'translate-y-0 opacity-100 transition-all duration-700 ease-in-out';

        return (
          <div
            key={item?.id ?? `slot-${index}`}
            className={`relative flex flex-col items-center ${removingClasses}`}
          >
            {isFrontAndRear && (
              <div className="absolute -top-12 text-center leading-tight">
                <div className="text-blue-500 font-bold">Front</div>
                <div className="text-green-500 font-bold">Rear</div>
              </div>
            )}

            {!isFrontAndRear && isFront && (
              <div className="absolute -top-6 text-blue-500 font-bold">Front</div>
            )}

            {!isFrontAndRear && isRear && (
              <div className="absolute -top-6 text-green-500 font-bold">Rear</div>
            )}

            <ArrayBox value={isEmptySlot ? '' : item.value} />
            {useQueueSlots && (
              <div className="mt-2 text-xs text-gray-400">
                {queueType === 'circular' || queueType === 'deque' ? `idx=${index}` : `${index}`}
              </div>
            )}
          </div>
        );
        })}
      </div>

      {isQueueEmpty && useQueueSlots && (
        <div className="mt-3 text-gray-300 text-sm sm:text-base">
          Queue is empty currently
        </div>
      )}
    </div>
  );
}
