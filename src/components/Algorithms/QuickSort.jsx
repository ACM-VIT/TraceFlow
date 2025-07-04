import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/ArrayBox';

export default function QuickSort({ array, isPlaying, onStepChange, onComplete, speed = 1, onTimelineStateChange = () => {}, onManualStep = () => {} }) {
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    generateSteps();
    // No need to clear green color with GSAP; React state will handle it
  }, [array]);

  useEffect(() => {
    if (onStepChange) onStepChange(steps[currentStep] || null);
  }, [currentStep, steps, onStepChange]);

  useEffect(() => {
    if (isPlaying && !isAnimating && steps.length > 0) {
      isPausedRef.current ? resumeAnimation() : startGSAPAnimation();
    } else if (!isPlaying && timelineRef.current) {
      pauseAnimation();
    }
  }, [isPlaying, steps, isAnimating]);

  useEffect(() => {
    resetAllBoxScales();
  }, [steps, currentStep]);

  // Live update GSAP timeline speed when speed prop changes
  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.timeScale(speed);
    }
  }, [speed]);

  const resetAllBoxScales = () => {
    if (!containerRef.current) return;
    const allBoxes = containerRef.current.querySelectorAll('[data-index] > div:last-child');
    gsap.set(allBoxes, { scale: 1, x: 0, opacity: 1, y: 0 });
  };

  const generateSteps = () => {
    const steps = [];
    const workingArray = [...array];
    setCurrentStep(0);
    setIsAnimating(false);
    isPausedRef.current = false;
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    steps.push({
      array: [...workingArray],
      left: 0,
      right: workingArray.length - 1,
      description: 'Starting Quick Sort',
      variables: { left: 0, right: workingArray.length - 1 },
      starting: true,
    });
    const quickSort = (arr, left, right, depth = 0) => {
      steps.push({
        array: [...arr],
        left,
        right,
        description: 'Checking base case: is left < right?',
        variables: { left, right },
        baseCaseCheck: true,
      });
      if (left < right) {
        const pivotIndex = partition(arr, left, right, steps, depth);
        steps.push({
          array: [...arr],
          left,
          right: pivotIndex - 1,
          description: 'Making recursive call left: quickSort(arr, left, pivotIndex - 1)',
          variables: { left, right: pivotIndex - 1 },
          recursiveCallLeft: true,
        });
        quickSort(arr, left, pivotIndex - 1, depth + 1);
        steps.push({
          array: [...arr],
          left: pivotIndex + 1,
          right,
          description: 'Making recursive call right: quickSort(arr, pivotIndex + 1, right)',
          variables: { left: pivotIndex + 1, right },
          recursiveCallRight: true,
        });
        quickSort(arr, pivotIndex + 1, right, depth + 1);
      } else if (left === right) {
        steps.push({
          array: [...arr],
          left,
          right,
          sorted: true,
          description: `Element at index ${left} is in correct position`,
          variables: { left, right },
        });
      }
    };
    quickSort(workingArray, 0, workingArray.length - 1);

    steps.push({
      array: [...workingArray],
      description: 'Quick Sort Complete!',
      completed: true,
      finalGreenAnimation: true,
      variables: { n: workingArray.length },
    });

    setSteps(steps);
  };

  const partition = (arr, left, right, steps, depth) => {
    const pivot = arr[right];
    let i = left - 1;
    steps.push({
      array: [...arr],
      left,
      right,
      pivotIndex: right,
      pivot,
      description: `Partitioning with pivot ${pivot} at index ${right}`,
      variables: { left, right, pivot, i, depth },
      partitioning: true,
    });
    for (let j = left; j < right; j++) {
      steps.push({
        array: [...arr],
        left,
        right,
        pivotIndex: right,
        pivot,
        comparingIndex: j,
        i,
        description: `Comparing ${arr[j]} with pivot ${pivot}`,
        variables: { left, right, pivot, i, j, depth },
        comparing: true,
      });
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({
          array: [...arr],
          left,
          right,
          pivotIndex: right,
          pivot,
          i,
          swappedIndex: j,
          description: `Swapped ${arr[i]} and ${arr[j]}`,
          variables: { left, right, pivot, i, j, depth },
          swapped: true,
        });
      }
    }
    [arr[i + 1], arr[right]] = [arr[right], arr[i + 1]];
    steps.push({
      array: [...arr],
      left,
      right,
      pivotIndex: i + 1,
      pivot,
      description: `Placed pivot ${pivot} at index ${i + 1}`,
      variables: { left, right, pivot, i: i + 1, depth },
      pivotPlaced: true,
    });
    return i + 1;
  };

  const pauseAnimation = () => {
    timelineRef.current?.pause();
    isPausedRef.current = true;
    setIsAnimating(false);
  };

  const resumeAnimation = () => {
    timelineRef.current?.resume();
    isPausedRef.current = false;
    setIsAnimating(true);
  };

  const startGSAPAnimation = () => {
    if (!containerRef.current || steps.length === 0) return;
    timelineRef.current?.kill();
    resetAllBoxScales();
    setIsAnimating(true);
    isPausedRef.current = false;

    onTimelineStateChange(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        isPausedRef.current = false;
        onTimelineStateChange(false);
        
        const allBoxes = containerRef.current?.querySelectorAll('[data-index] > div:last-child');
        allBoxes?.forEach((box) => {
          gsap.to(box, {
            scale: 1.15,
            duration: 0.05,
            ease: 'back.out(2)'
          });
          gsap.to(box, {
            scale: 1,
            duration: 0.1,
            ease: 'power2.out',
            delay: 0.05
          });
        });
        
        if (onComplete) onComplete();
      }
    });

    timelineRef.current = tl;
    const startStep = currentStep;

    steps.slice(startStep).forEach((step, index) => {
      const actualIndex = startStep + index;

      tl.call(() => {
        setCurrentStep(actualIndex);
      })
      .to({}, { duration: 0.3 });

      if (step.comparingIndex !== undefined) {
        const comparingBox = containerRef.current?.querySelector(`[data-index="${step.comparingIndex}"] > div:last-child`);
        const pivotBox = step.pivotIndex !== undefined ? containerRef.current?.querySelector(`[data-index="${step.pivotIndex}"] > div:last-child`) : null;

        if (comparingBox) {
          tl.set(comparingBox, { scale: 1 }, "<");

          if (step.swapped) {
            // Swap animation
            const swappedBox = step.swappedIndex !== undefined ? containerRef.current?.querySelector(`[data-index="${step.swappedIndex}"] > div:last-child`) : null;
            if (swappedBox) {
              tl.to(comparingBox, {
                scale: 1.2,
                duration: 0.2,
                ease: "back.out(2)"
              }, "<")
              .to(swappedBox, {
                scale: 1.2,
                duration: 0.2,
                ease: "back.out(2)"
              }, "<")
              .to(comparingBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              })
              .to(swappedBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              });
            }
          } else {
            // Comparison animation
            tl.to(comparingBox, {
              scale: 1.1,
              duration: 0.2,
              ease: "power2.out"
            }, "<")
            .to(comparingBox, {
              scale: 1,
              duration: 0.2,
              ease: "power2.out"
            });
          }
        }

        if (pivotBox) {
          tl.set(pivotBox, { scale: 1 }, "<")
          .to(pivotBox, {
            scale: 1.1,
            duration: 0.2,
            ease: "power2.out"
          }, "<")
          .to(pivotBox, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
          });
        }
      } else if (step.pivotPlaced) {
        // Pivot placement animation
        const pivotBox = step.pivotIndex !== undefined ? containerRef.current?.querySelector(`[data-index="${step.pivotIndex}"] > div:last-child`) : null;
        if (pivotBox) {
          tl.set(pivotBox, { scale: 1 }, "<")
          .to(pivotBox, {
            scale: 1.3,
            duration: 0.3,
            ease: "back.out(2)"
          }, "<")
          .to(pivotBox, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
          });
        }
      }
    });
  };

  const goToStep = (step) => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      onTimelineStateChange(false);
    }

    setIsAnimating(false);
    isPausedRef.current = false;

    const newStep = Math.max(0, Math.min(step, steps.length - 1));
    setCurrentStep(newStep);

    onManualStep();

    setTimeout(() => {
      resetAllBoxScales();
    }, 50);
  };

  useEffect(() => {
    return () => {
      onTimelineStateChange(false);
    };
  }, [onTimelineStateChange]);

  const currentStepData = steps[currentStep] || { array, variables: {}, comparison: null };

  return (
    <div className="space-y-6">
      <div ref={containerRef} className="flex justify-center gap-2 flex-wrap">
        {currentStepData.array.map((value, index) => (
          <div key={index} data-index={index}>
            <ArrayBox
              value={value}
              index={index}
              prefix="i"
              isActive={currentStepData.comparingIndex === index}
              isPivot={currentStepData.pivotIndex === index}
              isSwapped={currentStepData.swapped && (currentStepData.comparingIndex === index || currentStepData.swappedIndex === index)}
              isSorted={currentStepData.sorted}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => goToStep(currentStep - 1)}
          disabled={currentStep === 0 || isAnimating}
          className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600/80 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>

        <button
          onClick={() => goToStep(currentStep + 1)}
          disabled={currentStep >= steps.length - 1 || isAnimating}
          className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600/80 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>

      <div className="text-center text-gray-300">
        <p>Step {currentStep + 1} of {steps.length}</p>
        <p className="text-sm mt-1">{currentStepData.description}</p>
      </div>
    </div>
  );
}
