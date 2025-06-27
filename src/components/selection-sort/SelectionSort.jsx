import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function SelectionSort({ array, isPlaying }) {
  const containerRef = useRef(null);
  const animationRef = useRef(null);
  const hasSortedRef = useRef(false);
  const prevIsPlayingRef = useRef(false);

  useEffect(() => {
    if (!prevIsPlayingRef.current && isPlaying && hasSortedRef.current) {
      hasSortedRef.current = false;
    }
    prevIsPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || array.length === 0 || hasSortedRef.current) return;

    let cancelled = false;
    const arr = [...array];

    if (animationRef.current) animationRef.current.kill();
    const timeline = gsap.timeline();
    animationRef.current = timeline;

    const RED_GRADIENT = 'linear-gradient(180deg, rgba(255, 0, 0, 0.80) 0%, rgba(127, 0, 0, 0.80) 100%)';
    const GREEN_GRADIENT = 'linear-gradient(190deg, rgba(61, 215, 43, 0.60) 6.99%, rgba(8, 103, 35, 0.60) 92.32%)';
    const BASE_GRADIENT = 'linear-gradient(147deg, rgba(30, 32, 60, 0.60) 12.78%, rgba(48, 51, 75, 0.60) 91.88%)';

    const createRow = (values) => {
      const row = document.createElement('div');
      row.className = 'flex flex-wrap gap-x-12 gap-y-16 mb-32';
      values.forEach((val, i) => {
        const container = document.createElement('div');
        container.className = 'flex flex-col items-center';

        const label = document.createElement('div');
        label.className = 'text-[1.2vh] text-gray-300 mb-1';
        label.innerText = `i=${i}`;

        const el = document.createElement('div');
        el.className =
          'text-white text-xl font-bold flex items-center justify-center shadow-md transition-all';
        el.style.width = '6vh';
        el.style.height = '6vh';
        el.style.margin = '8px';
        el.style.borderRadius = '12.812px';
        el.style.border = '0.3vh solid rgba(116, 110, 229, 0.20)';
        el.style.background = BASE_GRADIENT;
        el.style.backdropFilter = 'blur(1.281vh)';
        el.innerText = val;
        el.id = `vis-box-${i}`;

        container.appendChild(label);
        container.appendChild(el);
        row.appendChild(container);
      });
      return row;
    };

    const resetContainer = () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
        const row = createRow(arr);
        containerRef.current.appendChild(row);
      }
    };

    const isSorted = (arr) => {
      for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) return false;
      }
      return true;
    };

    resetContainer();

    const sort = async () => {
      for (let i = 0; i < arr.length; i++) {
        if (cancelled) return;

        let minIdx = i;
        const rowEls = containerRef.current.lastChild.children;
        const elI = rowEls[i].children[1];

        const originalBorder = elI.style.border;
        elI.style.border = '0.3vh solid red';

        for (let j = i + 1; j < arr.length; j++) {
          if (cancelled) return;

          const elJ = rowEls[j].children[1];

          await new Promise((resolve) => {
            gsap.to(elJ, {
              background: RED_GRADIENT,
              duration: 0.3,
              onComplete: () => {
                gsap.to(elJ, {
                  background: BASE_GRADIENT,
                  duration: 0.3,
                  onComplete: resolve,
                });
              },
            });
          });

          if (arr[j] < arr[minIdx]) {
            minIdx = j;
          }
        }

        elI.style.border = originalBorder;

        if (cancelled) return;

        if (minIdx !== i) {
          const elJ = rowEls[minIdx].children[1];
          const dist = elJ.offsetLeft - elI.offsetLeft;

          await new Promise((resolve) => {
            const swapTimeline = gsap.timeline({ onComplete: resolve });

            swapTimeline.to([elI, elJ], {
              background: GREEN_GRADIENT,
              scale: 1.1,
              duration: 0.4,
            });

            swapTimeline.to(elI, { x: dist, duration: 0.8 }, '<');
            swapTimeline.to(elJ, { x: -dist, duration: 0.8 }, '<');

            swapTimeline.add(() => {
              const temp = arr[i];
              arr[i] = arr[minIdx];
              arr[minIdx] = temp;
              elI.innerText = arr[i];
              elJ.innerText = arr[minIdx];
              gsap.set([elI, elJ], { x: 0 });
            });

            swapTimeline.to([elI, elJ], {
              background: BASE_GRADIENT,
              scale: 1,
              duration: 0.4,
            });
          });
        }

        const newRow = createRow(arr);
        containerRef.current.appendChild(newRow);

        // Turn sorted elements green for current iteration
        const currentRowEls = containerRef.current.lastChild.children;
        for (let k = 0; k <= i; k++) {
          currentRowEls[k].children[1].style.background = GREEN_GRADIENT;
        }

        // Final check
        if (isSorted(arr)) {
          hasSortedRef.current = true;
          for (let k = 0; k < arr.length; k++) {
            currentRowEls[k].children[1].style.background = GREEN_GRADIENT;
          }
          break;
        }
      }
    };

    sort();

    return () => {
      cancelled = true;
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, [isPlaying, array]);

  return (
    <div className="flex flex-col items-center mt-20 px-4" ref={containerRef}></div>
  );
}
