import React, { useState, useEffect, useRef } from "react";
import Visualizer from "./Visualizer";
import Explanation from "./Explanation";
import PseudoCode from "./PseudoCode";
import type { AlgorithmState } from "./types";

interface AlgoLayoutProps {
  initialArray?: number[];
  onArrayChange?: (newArray: number[]) => void;
}

const AlgoLayout: React.FC<AlgoLayoutProps> = ({
  initialArray = [5, 3, 8, 1, 9],
  onArrayChange,
}) => {
  const [algorithmState, setAlgorithmState] = useState<AlgorithmState>({
    array: initialArray,
    currentI: -1,
    currentJ: -1,
    comparing: [],
    swapping: false,
    sortedIndices: [],
    isPlaying: false,
    comparisons: 0,
    swaps: 0,
  });

  const [isVisualizerExpanded, setIsVisualizerExpanded] = useState(false);
  const [isExplanationMinimized, setIsExplanationMinimized] = useState(false);
  const [isPseudoCodeMinimized, setIsPseudoCodeMinimized] = useState(false);
  const [speed, setSpeed] = useState(1);

  const historyRef = useRef<AlgorithmState[]>([]);
  const currentIndexRef = useRef(0);
  const sortingRef = useRef(false);
  const animationRef = useRef<number | null>(null);

  // Initialize history when component mounts or array changes
  useEffect(() => {
    resetHistory();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [initialArray]);

  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms / speed));

  const resetHistory = () => {
    const initialState = {
      array: [...initialArray],
      currentI: -1,
      currentJ: -1,
      comparing: [],
      swapping: false,
      sortedIndices: [],
      isPlaying: false,
      comparisons: 0,
      swaps: 0,
    };
    historyRef.current = [initialState];
    currentIndexRef.current = 0;
    setAlgorithmState(initialState);
    sortingRef.current = false;
  };

  const updateArray = (newArray: number[]) => {
    if (onArrayChange) onArrayChange(newArray);
    resetHistory();
  };

  const handlePausePlay = () => {
    if (algorithmState.isPlaying) {
      sortingRef.current = false;
      setAlgorithmState((prev) => ({ ...prev, isPlaying: false }));
    } else {
      if (currentIndexRef.current === historyRef.current.length - 1) {
        startInsertionSort();
      } else {
        sortingRef.current = true;
        setAlgorithmState((prev) => ({ ...prev, isPlaying: true }));
        continueSorting();
      }
    }
  };

  const startInsertionSort = async () => {
    sortingRef.current = true;
    currentIndexRef.current = historyRef.current.length - 1;
    setAlgorithmState((prev) => ({
      ...prev,
      isPlaying: true,
      currentI: 1,
      currentJ: 0,
      comparing: [0, 1],
    }));
    await insertionSort();
  };

  const insertionSort = async () => {
    let arr = [...algorithmState.array];
    let i = algorithmState.currentI >= 1 ? algorithmState.currentI : 1;
    let comparisons = algorithmState.comparisons;
    let swaps = algorithmState.swaps;
    let sorted = [...algorithmState.sortedIndices];

    outerLoop: for (; i < arr.length && sortingRef.current; i++) {
      sorted = Array.from({ length: i }, (_, idx) => idx);
      let j = i - 1;
      const key = arr[i];

      while (j >= 0 && arr[j] > key && sortingRef.current) {
        comparisons++;

        // Comparison step
        const compareState = {
          array: [...arr],
          currentI: i,
          currentJ: j,
          comparing: [j, j + 1],
          swapping: false,
          sortedIndices: [...sorted],
          isPlaying: true,
          comparisons,
          swaps,
        };
        addToHistory(compareState);
        await sleep(400);

        if (!sortingRef.current) break outerLoop;

        // Swap step
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;

        const swapState = {
          array: [...arr],
          currentI: i,
          currentJ: j,
          comparing: [j, j + 1],
          swapping: true,
          sortedIndices: [...sorted],
          isPlaying: true,
          comparisons,
          swaps,
        };
        addToHistory(swapState);
        await sleep(500);

        if (!sortingRef.current) break outerLoop;

        j--;
      }

      // After insertion
      sorted = Array.from({ length: i + 1 }, (_, idx) => idx);
      const insertState = {
        array: [...arr],
        currentI: i + 1,
        currentJ: -1,
        comparing: [],
        swapping: false,
        sortedIndices: [...sorted],
        isPlaying: i < arr.length - 1,
        comparisons,
        swaps,
      };
      addToHistory(insertState);
    }

    if (sortingRef.current) {
      sortingRef.current = false;
      const finalState = {
        ...algorithmState,
        array: [...arr],
        isPlaying: false,
        sortedIndices: Array.from({ length: arr.length }, (_, idx) => idx),
      };
      addToHistory(finalState);
    }
  };

  const addToHistory = (state: AlgorithmState) => {
    historyRef.current.push(state);
    currentIndexRef.current = historyRef.current.length - 1;
    setAlgorithmState(state);
  };

  const handleNext = () => {
    if (currentIndexRef.current < historyRef.current.length - 1) {
      currentIndexRef.current++;
      setAlgorithmState(historyRef.current[currentIndexRef.current]);
    } else if (algorithmState.isPlaying) {
      continueSorting();
    }
  };

  const handlePrevious = () => {
    if (currentIndexRef.current > 0) {
      currentIndexRef.current--;
      setAlgorithmState(historyRef.current[currentIndexRef.current]);
    }
  };

  const continueSorting = async () => {
    if (!algorithmState.isPlaying) return;
    await insertionSort();
  };

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
  };

  const handleToggleExpand = () => {
    setIsVisualizerExpanded((prev) => {
      if (!prev) {
        setIsExplanationMinimized(true);
        setIsPseudoCodeMinimized(true);
      }
      return !prev;
    });
  };

  const handleToggleMinimizeExplanation = () => {
    setIsExplanationMinimized((prev) => !prev);
    if (isExplanationMinimized) {
      setIsVisualizerExpanded(false);
    }
  };

  const handleToggleMinimizePseudoCode = () => {
    setIsPseudoCodeMinimized((prev) => !prev);
    if (isPseudoCodeMinimized) {
      setIsVisualizerExpanded(false);
    }
  };

  const bothMinimized = isExplanationMinimized && isPseudoCodeMinimized;

  return (
    <div className="px-4 sm:px-[2rem] h-auto min-h-screen pt-4 sm:pt-[2rem] w-full overflow-auto">
      <div className="flex flex-col md:hidden h-auto gap-4">
        <div className="h-[300px] min-h-[300px] w-full">
          <Visualizer
            state={algorithmState}
            onPausePlay={handlePausePlay}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isExpanded={false}
            onToggleExpand={handleToggleExpand}
            onArrayChange={updateArray}
            //onSpeedChange={handleSpeedChange}
            mobileView={true}
          />
        </div>

        <div className="flex flex-col gap-4 flex-grow">
          {!isExplanationMinimized && (
            <div
              className={`${
                isPseudoCodeMinimized ? "flex-grow" : "flex-grow-0"
              } min-h-[200px]`}
            >
              <Explanation
                state={algorithmState}
                isMinimized={isExplanationMinimized}
                onToggleMinimize={handleToggleMinimizeExplanation}
                isOtherMinimized={isPseudoCodeMinimized}
                isVisualizerExpanded={isVisualizerExpanded}
              />
            </div>
          )}

          {!isPseudoCodeMinimized && (
            <div
              className={`${
                isExplanationMinimized ? "flex-grow" : "flex-grow-0"
              } min-h-[200px]`}
            >
              <PseudoCode
                state={algorithmState}
                isMinimized={isPseudoCodeMinimized}
                onToggleMinimize={handleToggleMinimizePseudoCode}
                isOtherMinimized={isExplanationMinimized}
                isVisualizerExpanded={isVisualizerExpanded}
              />
            </div>
          )}
        </div>
      </div>

      <div className="hidden md:flex w-full gap-4">
        <div
          className={`flex w-full gap-4 ${
            isVisualizerExpanded
              ? "grid-cols-[1fr_0fr]"
              : bothMinimized
              ? "grid-cols-[1fr_auto]"
              : "grid-cols-[50%_50%]"
          }`}
        >
          <div className="h-full w-full">
            <Visualizer
              state={algorithmState}
              onPausePlay={handlePausePlay}
              onNext={handleNext}
              onPrevious={handlePrevious}
              isExpanded={isVisualizerExpanded}
              onToggleExpand={handleToggleExpand}
              onArrayChange={updateArray}
              //onSpeedChange={handleSpeedChange}
            />
          </div>

          <div
            className={`flex flex-col h-full ${
              bothMinimized ? "w-auto" : "w-[50%]"
            } gap-4`}
          >
            <div className="flex-grow min-h-[200px]">
              <Explanation
                state={algorithmState}
                isMinimized={isExplanationMinimized}
                onToggleMinimize={handleToggleMinimizeExplanation}
                isOtherMinimized={isPseudoCodeMinimized}
                isVisualizerExpanded={isVisualizerExpanded}
              />
            </div>

            <div className="flex-grow min-h-[200px]">
              <PseudoCode
                state={algorithmState}
                isMinimized={isPseudoCodeMinimized}
                onToggleMinimize={handleToggleMinimizePseudoCode}
                isOtherMinimized={isExplanationMinimized}
                isVisualizerExpanded={isVisualizerExpanded}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlgoLayout;
