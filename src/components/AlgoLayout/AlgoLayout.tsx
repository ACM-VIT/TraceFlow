import React, { useState, useEffect } from "react";
import Visualizer from "./Visualizer";
import Explanation from "./Explanation";
import PseudoCode from "./PseudoCode";

interface AlgoLayoutProps {
  initialArray?: number[];
  onArrayChange?: (newArray: number[]) => void;
}

interface State {
  array: number[];
  iteration: number;
  target: number;
  comparison: string;
  isPlaying: boolean;
}

const AlgoLayout: React.FC<AlgoLayoutProps> = ({
  initialArray = [5, 3, 8, 1, 9],
  onArrayChange,
}) => {
  const [state, setState] = useState<State>({
    array: initialArray,
    iteration: 0,
    target: 8,
    comparison: "None",
    isPlaying: false,
  });
  const [isVisualizerExpanded, setIsVisualizerExpanded] =
    useState<boolean>(false);
  const [isExplanationMinimized, setIsExplanationMinimized] =
    useState<boolean>(false);
  const [isPseudoCodeMinimized, setIsPseudoCodeMinimized] =
    useState<boolean>(false);

  useEffect(() => {
    setState((prev) => ({
      ...prev,
      array: initialArray,
      iteration: 0,
      comparison: "None",
    }));
  }, [initialArray]);

  const updateArray = (newArray: number[]) => {
    setState((prev) => ({
      ...prev,
      array: newArray,
      iteration: 0,
      comparison: "None",
    }));
    if (onArrayChange) {
      onArrayChange(newArray);
    }
  };

  const pseudoCode: string = `function example(arr) {
  for (let i = 0; i < arr.length; i++) {
    // Do something
  }
}`;

  const handlePausePlay = () => {
    setState((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const handleNext = () => {
    setState((prev) => ({
      ...prev,
      iteration: prev.iteration + 1,
      comparison: `Comparing ${prev.array[prev.iteration] || "N/A"} with next`,
    }));
  };

  const handlePrevious = () => {
    setState((prev) => ({
      ...prev,
      iteration: Math.max(0, prev.iteration - 1),
      comparison: `Reverted to iteration ${Math.max(0, prev.iteration - 1)}`,
    }));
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

  const bothMinimized: boolean =
    isExplanationMinimized && isPseudoCodeMinimized;

  return (
    <div className="px-4 sm:px-[2rem] h-auto min-h-screen pt-4 sm:pt-[2rem] w-full overflow-auto">
      <div className="flex flex-col md:hidden h-auto gap-4">
        <div className="h-[300px] min-h-[300px] w-full">
          <Visualizer
            state={state}
            onPausePlay={handlePausePlay}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isExpanded={false}
            onToggleExpand={handleToggleExpand}
            onArrayChange={updateArray}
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
                array={state.array}
                iteration={state.iteration}
                target={state.target}
                comparison={state.comparison}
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
                pseudoCode={pseudoCode}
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
              state={state}
              onPausePlay={handlePausePlay}
              onNext={handleNext}
              onPrevious={handlePrevious}
              isExpanded={isVisualizerExpanded}
              onToggleExpand={handleToggleExpand}
              onArrayChange={updateArray}
            />
          </div>

          <div
            className={`flex flex-col h-full ${
              bothMinimized ? "w-auto" : "w-[50%]"
            } gap-4`}
          >
            <div className="flex-grow min-h-[200px]">
              <Explanation
                array={state.array}
                iteration={state.iteration}
                target={state.target}
                comparison={state.comparison}
                isMinimized={isExplanationMinimized}
                onToggleMinimize={handleToggleMinimizeExplanation}
                isOtherMinimized={isPseudoCodeMinimized}
                isVisualizerExpanded={isVisualizerExpanded}
              />
            </div>

            <div className="flex-grow min-h-[200px]">
              <PseudoCode
                pseudoCode={pseudoCode}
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
