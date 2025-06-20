import React, { useState } from 'react';
import Visualizer from './visualiser';
import Explanation from './explanation';
import PseudoCode from './pseudoCode';

const AlgoLayout = () => {
  const [state, setState] = useState({
    array: [5, 3, 8, 1, 9],
    iteration: 0,
    target: 8,
    comparison: 'None',
    isPlaying: false,
  });
  const [isVisualizerExpanded, setIsVisualizerExpanded] = useState(false);
  const [isExplanationMinimized, setIsExplanationMinimized] = useState(false);
  const [isPseudoCodeMinimized, setIsPseudoCodeMinimized] = useState(false);

  const pseudoCode = `function example(arr) {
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
      comparison: `Comparing ${prev.array[prev.iteration] || 'N/A'} with next`,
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

  const bothMinimized = isExplanationMinimized && isPseudoCodeMinimized;

  return (
    <div 
      className="px-10 h-screen pt-4"
      style={{
        width: '100%',
        backgroundSize: 'cover',
      }}
    >
      <div
        className={`grid h-1/2 w-full gap-2 ${
          isVisualizerExpanded ? 'grid-cols-[1fr_0fr]' : bothMinimized ? 'grid-cols-[1fr_auto]' : 'grid-cols-[70%_30%]'
        }`}
      >
        <Visualizer
          state={state}
          onPausePlay={handlePausePlay}
          onNext={handleNext}
          onPrevious={handlePrevious}
          isExpanded={isVisualizerExpanded}
          onToggleExpand={handleToggleExpand}
        />
        <div className={`flex flex-col h-full gap-2 ${bothMinimized ? 'w-auto' : 'w-full'}`}>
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
  );
};

export default AlgoLayout;