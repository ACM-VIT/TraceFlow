import React, { useState, useRef, useEffect, useLayoutEffect, useMemo } from 'react';
import gsap from 'gsap';

function getInsertionSortPassesWithIds(inputArr) {
  const arr = inputArr.map((val, idx) => ({ id: idx, val }));
  const n = arr.length;
  const passes = [];
  let workingArr = arr.map(x => ({ ...x }));

  for (let i = 1; i < n; i++) {
    const steps = [];
    let arrCopy = workingArr.map(x => ({ ...x }));

    let j = i;
    while (j > 0 && arrCopy[j - 1].val > arrCopy[j].val) {
      steps.push({
        array: arrCopy.map(x => ({ ...x })),
        compare: [j - 1, j],
        swap: true
      });
      [arrCopy[j - 1], arrCopy[j]] = [arrCopy[j], arrCopy[j - 1]];
      j--;
    }

    if (j === i) {
      steps.push({
        array: arrCopy.map(x => ({ ...x })),
        compare: [j - 1, j],
        swap: false
      });
    }

    steps.push({
      array: arrCopy.map(x => ({ ...x })),
      compare: [],
      swap: false
    });

    passes.push(steps);
    workingArr = arrCopy;
  }

  return passes;
}

const BOX_WIDTH = 56;
const ROW_HEIGHT = 64;

const InsertionSort = ({ array }) => {
  if (!array || array.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full">
        <div className="text-white text-xl mt-12">Please enter an array and click Generate to visualize Insertion Sort.</div>
      </div>
    );
  }

  const n = array.length;
  const initialArray = useMemo(() => array.map((val, idx) => ({ id: idx, val })), [array]);
  const passes = useMemo(() => getInsertionSortPassesWithIds(array), [array]);
  const [currentPass, setCurrentPass] = useState(0);
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const itemRefs = useRef({});

  const totalWidth = n * BOX_WIDTH;
  const totalRows = passes.length;

  const currentSteps = passes[currentPass] || [];
  const current = currentSteps[step] || { array: initialArray, compare: [], swap: false };

  const idToIndex = {};
  current.array.forEach((item, idx) => {
    idToIndex[item.id] = idx;
  });

  useEffect(() => {
    if (!current || !current.compare.length) return;
    const [i, j] = current.compare;
    const color = current.swap ? '#dc2626' : '#22c55e';
    setIsAnimating(true);
    const idA = current.array[i]?.id;
    const idB = current.array[j]?.id;
    const elA = idA !== undefined ? itemRefs.current[idA] : null;
    const elB = idB !== undefined ? itemRefs.current[idB] : null;
    if (!elA || !elB) {
      setIsAnimating(false);
      return;
    }
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to([elA, elB], { backgroundColor: '#18182a', duration: 0.2 });
        setIsAnimating(false);
      }
    });
    tl.to(elA, { backgroundColor: color, duration: 0.35 })
      .to(elB, { backgroundColor: color, duration: 0.35 }, "+=0.25")
      .to([elA, elB], { backgroundColor: '#18182a', duration: 0.25 }, "+=0.3");
    return () => tl.kill();
  }, [step, currentPass]);

  useLayoutEffect(() => {
    initialArray.forEach((item, origIdx) => {
      const el = itemRefs.current[item.id];
      if (!el) return;
      const newIdx = idToIndex[item.id];
      const x = (newIdx - origIdx) * BOX_WIDTH;
      gsap.to(el, { x, duration: 0.4, ease: 'power2.inOut' });
    });
  }, [step, currentPass, initialArray, idToIndex]);

  useEffect(() => {
    if (isPlaying && !isAnimating) {
      if (step < currentSteps.length - 1) {
        const timeout = setTimeout(() => setStep(s => s + 1), 500);
        return () => clearTimeout(timeout);
      } else if (currentPass < passes.length - 1) {
        const timeout = setTimeout(() => {
          setCurrentPass(p => p + 1);
          setStep(0);
        }, 700);
        return () => clearTimeout(timeout);
      } else {
        setIsPlaying(false);
      }
    }
  }, [isPlaying, isAnimating, step, currentSteps.length, currentPass, passes.length]);

  const play = () => {
    if (isPlaying || (currentPass === passes.length - 1 && step === currentSteps.length - 1)) return;
    setIsPlaying(true);
  };
  const pause = () => setIsPlaying(false);
  const stepForward = () => {
    if (isAnimating) return;
    if (step < currentSteps.length - 1) {
      setStep(s => s + 1);
    } else if (currentPass < passes.length - 1) {
      setCurrentPass(p => p + 1);
      setStep(0);
    }
  };
  const stepBack = () => {
    if (isAnimating) return;
    if (step > 0) {
      setStep(s => s - 1);
    } else if (currentPass > 0) {
      setCurrentPass(p => p - 1);
      setStep(passes[currentPass - 1].length - 1);
    }
  };

  useEffect(() => {
    setCurrentPass(0);
    setStep(0);
    setIsPlaying(false);
  }, [array]);

  return (
    <div className="flex flex-col gap-8 w-full items-center">
      <div className="bg-[#18182a] p-8 rounded-2xl shadow-lg flex flex-col items-center w-fit mx-auto">
        <div className="mb-4 text-2xl font-bold text-center text-white">Visualisation</div>
        <div className="flex justify-center mb-2 gap-2">
          {initialArray.map((_, i) => (
            <div key={i} className="w-14 h-6 text-xs text-center text-gray-300 font-mono" style={{ lineHeight: '1.5rem' }}>
              i={i}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center gap-2 overflow-y-auto" style={{ maxHeight: '70vh', minHeight: ROW_HEIGHT * totalRows + 'px' }}>
          {passes.slice(0, currentPass).map((steps, i) => {
            const lastStep = steps[steps.length - 1];
            return (
              <div key={i} className="flex gap-2 justify-center">
                {Array.from({ length: n }).map((_, colIdx) => {
                  const item = lastStep.array[colIdx];
                  let cellClass = 'bg-[#23233a] border-2 border-white';
                  if (i >= 0 && colIdx <= i) cellClass = 'bg-green-600 border-green-400';
                  return (
                    <div key={colIdx} className={`w-14 h-14 rounded-lg flex flex-col justify-center items-center font-mono text-lg font-bold text-white transition-all duration-200 ${cellClass}`}>
                      {item?.val ?? ''}
                    </div>
                  );
                })}
              </div>
            );
          })}
          <div className="flex gap-2 justify-center">
            {Array.from({ length: n }).map((_, colIdx) => {
              const item = current.array[colIdx];
              let cellClass = 'bg-[#23233a] border-2 border-white';
              if (current.compare.length && (colIdx === current.compare[0] || colIdx === current.compare[1])) {
                cellClass = current.swap ? 'bg-red-600 border-red-400' : 'bg-yellow-500 border-yellow-400';
              }
              if (currentPass >= 0 && colIdx <= currentPass) {
                cellClass = 'bg-green-600 border-green-400';
              }
              return (
                <div key={colIdx} className={`w-14 h-14 rounded-lg flex flex-col justify-center items-center font-mono text-lg font-bold text-white transition-all duration-200 ${cellClass}`}>
                  {item?.val ?? ''}
                </div>
              );
            })}
          </div>
          {currentPass === passes.length - 1 && step === currentSteps.length - 1 && (
            <div className="flex gap-2 justify-center mt-4">
              {current.array.map((item, colIdx) => (
                <div key={colIdx} className="w-14 h-14 rounded-lg flex flex-col justify-center items-center font-mono text-lg font-bold text-white bg-green-600 border-3 border-white-700">
                  {item?.val ?? ''}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex gap-2 justify-center mt-6">
          <button onClick={stepBack} className="bg-gray-600 hover:bg-gray-800 px-4 py-2 rounded text-white" disabled={currentPass === 0 && step === 0 || isAnimating}>Prev</button>
          <button onClick={play} className="bg-yellow-600 hover:bg-yellow-800 px-4 py-2 rounded text-white" disabled={isPlaying || (currentPass === passes.length - 1 && step === currentSteps.length - 1) || isAnimating}>Play</button>
          <button onClick={pause} className="bg-gray-600 hover:bg-gray-800 px-4 py-2 rounded text-white" disabled={!isPlaying}>Pause</button>
          <button onClick={stepForward} className="bg-gray-600 hover:bg-gray-800 px-4 py-2 rounded text-white" disabled={(currentPass === passes.length - 1 && step === currentSteps.length - 1) || isAnimating}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default InsertionSort;
