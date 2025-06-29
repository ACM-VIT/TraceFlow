import React, { useState, useEffect, useRef } from "react";
import ArrayVisualizer from "./ArrayVisualizer";
import ExplanationPanel from "./ExplanationPanel";
import PseudoCodePanel from "./PseudoCodePanel";
import ControlButtons from "./ControlButtons";

interface AlgorithmState {
  array: number[];
  cues: {
    comparing?: number[];
    swapping?: boolean;
    sortedIndices?: number[];
    currentI?: number;
    currentJ?: number;
  };
  currentLine: number;
  comparisons: number;
  swaps: number;
}

const insertionSortPseudoCode = [
  "for i from 1 to n-1",
  "  key = arr[i]",
  "  j = i - 1",
  "  while j >= 0 and arr[j] > key",
  "    arr[j + 1] = arr[j]",
  "    j = j - 1",
  "  arr[j + 1] = key",
];

function* insertionSortGenerator(arr: number[]): Generator<AlgorithmState> {
  let array = [...arr];
  let comparisons = 0;
  let swaps = 0;
  yield { array: [...array], cues: {}, currentLine: -1, comparisons, swaps };
  for (let i = 1; i < array.length; i++) {
    yield {
      array: [...array],
      cues: { currentI: i },
      currentLine: 0,
      comparisons,
      swaps,
    };
    let key = array[i];
    let j = i - 1;
    yield {
      array: [...array],
      cues: { currentI: i },
      currentLine: 1,
      comparisons,
      swaps,
    };
    yield {
      array: [...array],
      cues: { currentI: i, currentJ: j },
      currentLine: 2,
      comparisons,
      swaps,
    };
    while (j >= 0 && array[j] > key) {
      comparisons++;
      yield {
        array: [...array],
        cues: { comparing: [j, j + 1], currentI: i, currentJ: j },
        currentLine: 3,
        comparisons,
        swaps,
      };
      array[j + 1] = array[j];
      swaps++;
      yield {
        array: [...array],
        cues: {
          swapping: true,
          comparing: [j, j + 1],
          currentI: i,
          currentJ: j,
        },
        currentLine: 4,
        comparisons,
        swaps,
      };
      j--;
      yield {
        array: [...array],
        cues: { currentI: i, currentJ: j },
        currentLine: 5,
        comparisons,
        swaps,
      };
    }
    array[j + 1] = key;
    yield {
      array: [...array],
      cues: { currentI: i },
      currentLine: 6,
      comparisons,
      swaps,
    };
  }
  yield {
    array: [...array],
    cues: {
      sortedIndices: Array.from({ length: array.length }, (_, idx) => idx),
    },
    currentLine: -1,
    comparisons,
    swaps,
  };
}

interface InsertionSortVisualizerProps {
  initialArray?: number[];
}

const InsertionSortVisualizer: React.FC<InsertionSortVisualizerProps> = ({
  initialArray = [5, 3, 8, 1, 9],
}) => {
  const [currentState, setCurrentState] = useState<AlgorithmState | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const historyRef = useRef<AlgorithmState[]>([]);
  const currentIndexRef = useRef(0);
  const generatorRef = useRef<Generator<AlgorithmState> | null>(null);
  const animationRef = useRef<number | NodeJS.Timeout | null>(null);
  const generatorDoneRef = useRef(false);
  const initialArrayRef = useRef<string | undefined>(undefined);

  // Initialize on mount and when initialArray changes
  useEffect(() => {
    const currentArrayString = JSON.stringify(initialArray);
    if (initialArrayRef.current !== currentArrayString) {
      initialArrayRef.current = currentArrayString;
      resetGenerator(initialArray);
    }
  }, [initialArray]);

  const resetGenerator = (array: number[]) => {
    if (generatorRef.current) {
      generatorRef.current.return(undefined);
    }
    generatorRef.current = insertionSortGenerator(array);
    generatorDoneRef.current = false;
    const firstState = generatorRef.current.next().value;
    if (firstState) {
      historyRef.current = [firstState];
      currentIndexRef.current = 0;
      setCurrentState(firstState);
    }
    setIsPlaying(false);
  };

  const stepForward = () => {
    if (!currentState || isPlaying) return;
    if (currentIndexRef.current < historyRef.current.length - 1) {
      currentIndexRef.current++;
      setCurrentState(historyRef.current[currentIndexRef.current]);
    } else if (generatorRef.current && !generatorDoneRef.current) {
      const next = generatorRef.current.next();
      if (!next.done && next.value) {
        historyRef.current.push(next.value);
        currentIndexRef.current++;
        setCurrentState(next.value);
      } else {
        generatorDoneRef.current = true;
      }
    }
  };

  const stepBackward = () => {
    if (!currentState || isPlaying) return;
    if (currentIndexRef.current > 0) {
      currentIndexRef.current--;
      setCurrentState(historyRef.current[currentIndexRef.current]);
    }
  };
  const cleanupAnimation = () => {
    if (animationRef.current) {
      if (typeof animationRef.current === "number") {
        cancelAnimationFrame(animationRef.current);
      } else {
        clearTimeout(animationRef.current);
      }
      animationRef.current = null;
    }
  };
  const play = () => {
    if (isPlaying || !currentState) return;

    // Ensure generator exists
    if (!generatorRef.current) {
      generatorRef.current = insertionSortGenerator(initialArray);
      historyRef.current = [generatorRef.current.next().value];
      currentIndexRef.current = 0;
      setCurrentState(historyRef.current[0]);
    }

    setIsPlaying(true);
    generatorDoneRef.current = false;

    const animate = () => {
      if (!isPlaying || !generatorRef.current) {
        cleanupAnimation();
        return;
      }

      if (generatorDoneRef.current) {
        setIsPlaying(false);
        cleanupAnimation();
        return;
      }

      if (currentIndexRef.current < historyRef.current.length - 1) {
        currentIndexRef.current++;
        setCurrentState(historyRef.current[currentIndexRef.current]);
      } else {
        const next = generatorRef.current.next();
        if (!next.done && next.value) {
          historyRef.current.push(next.value);
          currentIndexRef.current++;
          setCurrentState(next.value);
        } else {
          generatorDoneRef.current = true;
          setIsPlaying(false);
          cleanupAnimation();
          return;
        }
      }

      // Use consistent timeout type
      animationRef.current = setTimeout(() => {
        requestAnimationFrame(animate);
      }, 500);
    };

    cleanupAnimation(); // Clear any existing animation
    animationRef.current = requestAnimationFrame(animate);
  };

  const pause = () => {
    setIsPlaying(false);
    cleanupAnimation();
  };

  const handleRandomize = () => {
    if (isPlaying) return;
    const newArray = Array.from(
      { length: 8 },
      () => Math.floor(Math.random() * 20) + 1
    );
    resetGenerator(newArray);
  };

  const canGoBack = currentIndexRef.current > 0;
  const canGoForward =
    currentIndexRef.current < historyRef.current.length - 1 ||
    !generatorDoneRef.current;

  return (
    <div className="flex flex-col gap-4 p-4">
      {currentState && (
        <>
          <ArrayVisualizer state={currentState} />
          <div className="flex gap-4 items-center justify-center">
            <ControlButtons
              onPlay={play}
              onPause={pause}
              onNext={stepForward}
              onPrevious={stepBackward}
              isPlaying={isPlaying}
              canGoBack={canGoBack}
              canGoForward={canGoForward}
            />
            <button
              onClick={handleRandomize}
              className="px-3 py-1 text-sm text-white rounded-full hover:bg-gray-600/80 transition-all backdrop-blur-sm bg-gray-500/80"
            >
              Randomize
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ExplanationPanel state={currentState} />
            <PseudoCodePanel
              pseudocode={insertionSortPseudoCode}
              currentLine={currentState.currentLine}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default InsertionSortVisualizer;
