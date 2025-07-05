import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import BubbleSort from '../Algorithms/BubbleSort';
import LinearSearch from '../Algorithms/LinearSearch';
import BinarySearch from '../Algorithms/BinarySearch';
import SelectionSort from '../Algorithms/SelectionSort';
import InsertionSort from '../Algorithms/InsertionSort';
import QuickSort from '../Algorithms/QuickSort';
import MergeSort from '../Algorithms/MergeSort';
import Queue from '../Algorithms/Queue';

export default function VisualizationArea({ array, algorithm, searchValue, isPlaying, onPlayStateChange, onStepChange, onFullscreenChange, isFullscreen }) {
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
      tween = gsap.to({}, {
        duration: 0.03,
        repeat: -1,
        onRepeat: () => {
          angle += 2;
          card.style.setProperty("--angle", `${angle % 360}deg`);
        },
      });
    };

    const mouseLeave = () => {
      if (tween) tween.kill();
      gsap.to({}, {
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => {
          angle = gsap.utils.interpolate(angle, 135, 0.1);
          card.style.setProperty("--angle", `${angle % 360}deg`);
        },
      });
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

  const handleRestart = () => {
    setRestartKey((k) => k + 1);
    setIsCompleted(false);
    setCurrentStepData(null);
    setAnimationSpeed(1);
    onPlayStateChange(true);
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
    };

    if (algorithm.id === 'queue' && array.length === 0) {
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

  const getMinHeight = () => (isFullscreen ? '85vh' : '700px');

  return (
    <div
      ref={cardRef}
      className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ minHeight: getMinHeight() }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
          <h2 className="text-white text-xl font-bold">Visualisation</h2>
        </div>

        <div className="flex-1 p-6 flex flex-col justify-center">
          {renderAlgorithm()}
        </div>
      </div>
    </div>
  );
}
