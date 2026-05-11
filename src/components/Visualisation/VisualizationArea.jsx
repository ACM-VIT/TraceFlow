import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import BubbleSort from '../Algorithms/Array/BubbleSort';
import LinearSearch from '../Algorithms/Array/LinearSearch';
import BinarySearch from '../Algorithms/Array/BinarySearch';
import SelectionSort from '../Algorithms/Array/SelectionSort';
import InsertionSort from '../Algorithms/Array/InsertionSort';
import QuickSort from '../Algorithms/Array/QuickSort';
import MergeSort from '../Algorithms/Array/MergeSort';
import Queue from '../Algorithms/Queue';
import ColorLegend from './ColorLegend';

export default function VisualizationArea({
  array,
  algorithm,
  searchValue,
  isPlaying,
  onPlayStateChange,
  onStepChange,
  onFullscreenChange,
  isFullscreen,
  frontIndex,
  rearIndex,
  queueType,
  queueSize,
  queueCapacity,
  useQueueSlots,
}) {
  const [currentStepData, setCurrentStepData] = useState(null);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [canChangeSpeed, setCanChangeSpeed] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [restartKey, setRestartKey] = useState(0);
  const cardRef = useRef(null);

  useEffect(() => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    let angle = 135;
    let tween;

    const mouseEnter = () => {
      tween = gsap.to(
        {},
        {
          duration: 0.03,
          repeat: -1,
          onRepeat: () => {
            angle += 2;
            card.style.setProperty("--angle", `${angle % 360}deg`);
          },
        }
      );
    };

    const mouseLeave = () => {
      if (tween) tween.kill();
      gsap.to(
        {},
        {
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            angle = gsap.utils.interpolate(angle, 135, 0.1);
            card.style.setProperty("--angle", `${angle % 360}deg`);
          },
        }
      );
    };

    card.addEventListener("mouseenter", mouseEnter);
    card.addEventListener("mouseleave", mouseLeave);

    return () => {
      if (tween) tween.kill();
      card.removeEventListener("mouseenter", mouseEnter);
      card.removeEventListener("mouseleave", mouseLeave);
    };
  }, []);

  useEffect(() => {
    setIsCompleted(false);
    setRestartKey((k) => k + 1);
    setAnimationSpeed(1);
  }, [algorithm, array]);

  const handleStepChange = (stepData) => {
    setCurrentStepData(stepData);
    if (onStepChange) {
      onStepChange(stepData);
    }
  };

  const handleComplete = () => {
    onPlayStateChange(false);
    setIsCompleted(true);
  };

  const handleManualStep = () => {
    if (!isPlaying) setCanChangeSpeed(true);
    if (isCompleted) {
      setIsCompleted(false);
    }
  };

  const handlePlay = () => {
    if (!isPlaying) setCanChangeSpeed(false);
    onPlayStateChange(!isPlaying);
  };

  const toggleFullscreen = () => {
    const newFullscreenState = !isFullscreen;
    if (onFullscreenChange) {
      onFullscreenChange(newFullscreenState);
    }
  };

  const handleTimelineStateChange = (timelineActive) => {
    setCanChangeSpeed(!timelineActive);
  };

  const handleAlgorithmSelect = (algorithm) => {
    setCanChangeSpeed(!isPlaying);
  };

  const handleSearchValueChange = (value) => {
    setCanChangeSpeed(!isPlaying);
  };

  const handleRestart = () => {
    onPlayStateChange(false);
   
    setTimeout(() => {
      setRestartKey((k) => k + 1);
      setIsCompleted(false);
      setCurrentStepData(null);
      setAnimationSpeed(1);
      setCanChangeSpeed(false);
      setTimeout(() => {
        onPlayStateChange(true);
      }, 50);
    }, 50);
  };

  const renderAlgorithm = () => {
    if (!algorithm) {
      return (
        <div className="text-center text-gray-400 py-20">
          <div className="space-y-4">
            <svg className="w-16 h-16 mx-auto text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-lg">Select an algorithm to begin visualization</p>
            <p className="text-sm text-gray-500">Choose from sorting or searching algorithms above</p>
          </div>
        </div>
      );
    }

    const commonProps = {
      array,
      isPlaying,
      onStepChange: handleStepChange,
      onComplete: handleComplete,
      speed: animationSpeed,
      onTimelineStateChange: handleTimelineStateChange,
      onManualStep: handleManualStep,
      frontIndex,
      rearIndex,
      queueType,
      queueSize,
      queueCapacity,
      useQueueSlots,
    };

    if (algorithm.id === 'queue' && (queueSize ?? array.length) === 0 && !useQueueSlots) {
      return (
        <div className="text-center text-gray-400 py-20">
          <div className="space-y-2">
            <svg className="w-12 h-12 mx-auto text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M3 14h18" />
            </svg>
            <p className="text-lg italic">The queue is currently empty.</p>
          </div>
        </div>
      );
    }

    switch (algorithm.id) {
      case 'queue':
        return <Queue key={restartKey} {...commonProps} />;
      case 'bubble':
        return <BubbleSort key={restartKey} {...commonProps} />;
      case 'selection':
        return <SelectionSort key={restartKey} {...commonProps} />;
      case 'merge':
        return <MergeSort key={restartKey} {...commonProps} />;
      case 'quick':
        return <QuickSort key={restartKey} {...commonProps} />;
      case 'linear':
        return <LinearSearch key={restartKey} {...commonProps} searchValue={searchValue} />;
      case 'binary':
        return <BinarySearch key={restartKey} {...commonProps} searchValue={searchValue} />;
      case 'insertion':
        return <InsertionSort key={restartKey} {...commonProps} />;
      default:
        return (
          <div className="text-center text-gray-400 py-20">
            <div className="space-y-4">
              <svg className="w-16 h-16 mx-auto text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-lg">Algorithm "{algorithm.name}" is not yet implemented</p>
              <p className="text-sm text-gray-500">This feature is coming soon</p>
            </div>
          </div>
        );
    }
  };

  const getMinHeight = () => {
    if (isFullscreen) {
      return '85vh'; 
    }
    return '700px'; 
  };

  return (
    <div
      ref={cardRef}
      className="cards  border-mask relative group w-full h-full rounded-2xl p-[2px] pb-50 overflow-hidden transition-all duration-300"
      style={{ minHeight: getMinHeight() }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
          <h2 className="text-white text-xl font-bold">Visualisation</h2>
          <div className="flex items-center gap-4">
            {algorithm && (
              <>
                <button
                  onClick={handlePlay}
                  className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full hover:bg-gray-600/80 transition-all relative overflow-hidden group"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <span className="relative z-10">
                    {isPlaying ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </span>
                </button>
                <button
                  onClick={handleRestart}
                  className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full hover:bg-gray-600/80 transition-all relative overflow-hidden group ml-2"
                  title="Restart"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <span className="relative z-10 -left-px -bottom-px -translate-x-[60%] translate-y-[60%]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 5V2L7 7l5 5V8c3.31 0 6 2.69 6 6 0 1.3-.42 2.5-1.13 3.47l1.46 1.46C20.07 17.09 21 15.15 21 13c0-4.42-3.58-8-8-8z" />
                    </svg>
                  </span>
                </button>
                <div className="flex items-center ml-2">
                  <label htmlFor="speed-toggle" className="text-gray-300 text-xs mr-1">Speed</label>
                  <button
                    id="speed-toggle"
                    onClick={() => {
                      const speeds = [1, 1.5, 2];
                      const currentIdx = speeds.indexOf(animationSpeed);
                      const nextIdx = (currentIdx + 1) % speeds.length;
                      setAnimationSpeed(speeds[nextIdx]);
                    }}
                    className="bg-gray-500/80 backdrop-blur-sm text-white w-12 h-12 flex items-center justify-center rounded-full hover:bg-gray-600/80 transition-all relative overflow-hidden group"
                    title="Change speed"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <span className="relative z-10 font-semibold select-none">{animationSpeed}x</span>
                  </button>
                </div>
              </>
            )}

            <button
              onClick={toggleFullscreen}
              className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 p-6 flex flex-col justify-center">
          {renderAlgorithm()}
        </div>
        {algorithm && (
          <div className="absolute bottom-0 z-20 flex justify-center w-full">
              <ColorLegend algorithm={algorithm} />
          </div>
        )}
      </div>
    </div>
  );
}
