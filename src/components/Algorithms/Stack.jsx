import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/Queue_box.jsx';

export default function VisualizationArea({ array, removingId }) {
  const [displayArray, setDisplayArray] = useState(array);
  const itemRefs = useRef({});

  // Sync new pushes
  useEffect(() => {
    if (array.length >= displayArray.length) {
      setDisplayArray(array);
    }
  }, [array]);

  // Animate pop using GSAP
  useEffect(() => {
  if (removingId !== null) {
    const el = itemRefs.current[removingId];
    if (!el) return;

    gsap.to(el, {
      opacity: 0,
      y: -30,
      scale: 0.8,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => {
        setDisplayArray((prev) => prev.filter((item) => item.id !== removingId));
        setRemovingId(null);
      },
    });
  }
}, [removingId]);


  return (
    <div className="flex flex-col-reverse items-center justify-end min-h-[400px] space-y-3 space-y-reverse">
      {displayArray.map((item, index) => {
        const isTop = index === displayArray.length - 1;

        return (
          <div
            key={item.id}
            ref={(el) => (itemRefs.current[item.id] = el)}
            className="relative flex flex-col items-center"
          >
            {isTop && (
              <div className="absolute -top-6 text-purple-500 font-bold text-sm">Top</div>
            )}
            <ArrayBox value={item.value} />
          </div>
        );
      })}
    </div>
  );
}
