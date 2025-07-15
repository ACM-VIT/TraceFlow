import React, { useEffect, useRef, useState } from 'react';
import ArrayBox from '../Visualisation/Queue_box.jsx';

export default function VisualizationArea({ array }) {
  const [displayArray, setDisplayArray] = useState(array);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    if (array.length < displayArray.length) {
      // Element removed, mark it for removal animation
      const removedItem = displayArray[0];
      setRemovingId(removedItem.id);
    } else {
      // Enqueue or no change, update immediately
      setDisplayArray(array);
    }
  }, [array]);

  useEffect(() => {
    if (removingId !== null) {
      // After animation duration, remove from displayArray and clear removingId
      const timeout = setTimeout(() => {
        setDisplayArray((prev) => prev.filter((item) => item.id !== removingId));
        setRemovingId(null);
      }, 700); // match transition duration below

      return () => clearTimeout(timeout);
    }
  }, [removingId]);

  return (
    <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-0 min-h-[400px] overflow-visible">
      {displayArray.map((item, index) => {
        const isOnlyElement = displayArray.length === 1;
        const isFront = index === 0;
        const isRear = index === displayArray.length - 1;

        const removingClasses =
          item.id === removingId
            ? 'translate-y-20 opacity-0 transition-all duration-700 ease-in-out'
            : 'translate-y-0 opacity-100 transition-all duration-700 ease-in-out';

        return (
          <div
            key={item.id}
            className={`relative flex flex-col items-center ${removingClasses}`}
          >
            {isOnlyElement && (
              <div className="absolute -top-12 text-center leading-tight">
                <div className="text-blue-500 font-bold">Front</div>
                <div className="text-green-500 font-bold">Rear</div>
              </div>
            )}

            {!isOnlyElement && isFront && (
              <div className="absolute -top-6 text-blue-500 font-bold">Front</div>
            )}

            {!isOnlyElement && isRear && (
              <div className="absolute -top-6 text-green-500 font-bold">Rear</div>
            )}

            <ArrayBox value={item.value} />
          </div>
        );
      })}
    </div>
  );
}
import React, { useEffect, useRef, useState } from 'react';
import ArrayBox from '../Visualisation/Queue_box.jsx';

export default function VisualizationArea({ array }) {
  const [displayArray, setDisplayArray] = useState(array);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    if (array.length < displayArray.length) {
      // Element removed, mark it for removal animation
      const removedItem = displayArray[0];
      setRemovingId(removedItem.id);
    } else {
      // Enqueue or no change, update immediately
      setDisplayArray(array);
    }
  }, [array]);

  useEffect(() => {
    if (removingId !== null) {
      // After animation duration, remove from displayArray and clear removingId
      const timeout = setTimeout(() => {
        setDisplayArray((prev) => prev.filter((item) => item.id !== removingId));
        setRemovingId(null);
      }, 700); // match transition duration below

      return () => clearTimeout(timeout);
    }
  }, [removingId]);

  return (
    <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-0 min-h-[400px] overflow-visible">
      {displayArray.map((item, index) => {
        const isOnlyElement = displayArray.length === 1;
        const isFront = index === 0;
        const isRear = index === displayArray.length - 1;

        const removingClasses =
          item.id === removingId
            ? 'translate-y-20 opacity-0 transition-all duration-700 ease-in-out'
            : 'translate-y-0 opacity-100 transition-all duration-700 ease-in-out';

        return (
          <div
            key={item.id}
            className={`relative flex flex-col items-center ${removingClasses}`}
          >
            {isOnlyElement && (
              <div className="absolute -top-12 text-center leading-tight">
                <div className="text-blue-500 font-bold">Front</div>
                <div className="text-green-500 font-bold">Rear</div>
              </div>
            )}

            {!isOnlyElement && isFront && (
              <div className="absolute -top-6 text-blue-500 font-bold">Front</div>
            )}

            {!isOnlyElement && isRear && (
              <div className="absolute -top-6 text-green-500 font-bold">Rear</div>
            )}

            <ArrayBox value={item.value} />
          </div>
        );
      })}
    </div>
  );
}
