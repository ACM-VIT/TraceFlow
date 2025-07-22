import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../../Visualisation/ArrayBox';

export default function QuickSort({ array, isPlaying, onStepChange, onComplete, speed = 1 }) {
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

  // Restart animation on speed change if playing and animating
  useEffect(() => {
    if (isPlaying && isAnimating) {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
      startGSAPAnimation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        isPausedRef.current = false;
        const allBoxes = containerRef.current?.querySelectorAll('[data-index] > div:last-child');
        allBoxes?.forEach((box) => {
          gsap.to(box, {
            scale: 1.15,
            duration: 0.05 / speed,
            ease: 'back.out(2)'
          });
          gsap.to(box, {
            scale: 1,
            duration: 0.1 / speed,
            ease: 'power2.out',
            delay: 0.05 / speed
          });
        });
        gsap.to(containerRef.current, {
          scale: 1.05,
          duration: 0.3 / speed,
          ease: 'back.out(1.7)'
        });
        gsap.to(containerRef.current, {
          scale: 1,
          duration: 0.3 / speed,
          ease: 'power2.out',
          delay: 0.3 / speed
        });
        onComplete?.();
      }
    });
    timelineRef.current = tl;
    const startStep = currentStep;
    steps.slice(startStep).forEach((step, index) => {
      const actualIndex = startStep + index;
      const isSwapStep = step.swapped;
      const prevStep = actualIndex > 0 ? steps[actualIndex - 1] : null;

      // Swap animation (BubbleSort style)
      if (isSwapStep && prevStep && step.swappedIndex !== undefined && step.i !== undefined) {
        tl.call(() => setCurrentStep(actualIndex - 1));
        const iBox = containerRef.current?.querySelector(`[data-index="${step.i}"] > div:last-child`);
        const jBox = containerRef.current?.querySelector(`[data-index="${step.swappedIndex}"] > div:last-child`);
        if (iBox && jBox) {
          tl.set([iBox, jBox], { scale: 1, x: 0 }, "<");
          const iRect = iBox.getBoundingClientRect();
          const jRect = jBox.getBoundingClientRect();
          const dx = jRect.left - iRect.left;
          tl.to(iBox, { x: dx, duration: 0.6 / speed, ease: "power2.inOut" }, `>${0.2 / speed}`)
            .to(jBox, { x: -dx, duration: 0.6 / speed, ease: "power2.inOut" }, "<")
            .call(() => setCurrentStep(actualIndex))
            .to([iBox, jBox], { x: 0, scale: 1, duration: 0.3 / speed, ease: "power2.out" }, `>${0.1 / speed}`);
        } else {
          tl.call(() => setCurrentStep(actualIndex));
          tl.to({}, { duration: 0.5 / speed });
        }
        return; // Don't process other animations for this step
      }

      // Comparison animation
      if (step.comparingIndex !== undefined) {
        tl.call(() => setCurrentStep(actualIndex));
        const comparingBox = containerRef.current?.querySelector(`[data-index="${step.comparingIndex}"] > div:last-child`);
        if (comparingBox) {
          tl.set(comparingBox, { scale: 1, x: 0 }, "<");
          tl.to(comparingBox, { scale: 1.1, duration: 0.3 / speed, ease: "back.out(1.7)" }, `<${0.1 / speed}`);
          tl.to(comparingBox, { scale: 1, duration: 0.3 / speed, ease: "power2.out" }, `>${0.1 / speed}`);
        } else {
          tl.to({}, { duration: 0.5 / speed });
        }
        return;
      }

      // Pivot placement animation
      if (step.pivotPlaced && step.pivotIndex !== undefined && prevStep && prevStep.pivotIndex !== undefined) {
        tl.call(() => setCurrentStep(actualIndex - 1));
        const newPivotBox = containerRef.current?.querySelector(`[data-index="${step.pivotIndex}"] > div:last-child`);
        const oldPivotBox = containerRef.current?.querySelector(`[data-index="${prevStep.pivotIndex}"] > div:last-child`);
        if (newPivotBox && oldPivotBox && step.pivotIndex !== prevStep.pivotIndex) {
          tl.set([newPivotBox, oldPivotBox], { scale: 1, x: 0 }, "<");
          const newRect = newPivotBox.getBoundingClientRect();
          const oldRect = oldPivotBox.getBoundingClientRect();
          const dx = oldRect.left - newRect.left;
          tl.to(newPivotBox, { x: dx, duration: 0.6 / speed, ease: "power2.inOut" }, `>${0.2 / speed}`)
            .to(oldPivotBox, { x: -dx, duration: 0.6 / speed, ease: "power2.inOut" }, "<")
            .call(() => setCurrentStep(actualIndex))
            .to([newPivotBox, oldPivotBox], { x: 0, scale: 1, duration: 0.3 / speed, ease: "power2.out" }, `>${0.1 / speed}`)
            .to(newPivotBox, { scale: 1.2, duration: 0.3 / speed, ease: "back.out(2)" }, `>${0.1 / speed}`)
            .to(newPivotBox, { scale: 1, duration: 0.3 / speed, ease: "power2.out" });
        } else if (newPivotBox) {
          tl.set(newPivotBox, { scale: 1 }, "<");
          tl.to(newPivotBox, { scale: 1.2, duration: 0.3 / speed, ease: "back.out(2)" }, "<");
          tl.to(newPivotBox, { scale: 1, duration: 0.3 / speed, ease: "power2.out" });
        } else {
          tl.to({}, { duration: 0.5 / speed });
        }
        return;
      }

      // For all other steps, just update the state with a short delay
      tl.call(() => setCurrentStep(actualIndex));
      tl.to({}, { duration: 0.5 / speed });
    });
  };

  const goToStep = (step) => {
    timelineRef.current?.kill();
    setIsAnimating(false);
    isPausedRef.current = false;
    const newStep = Math.max(0, Math.min(step, steps.length - 1));
    setCurrentStep(newStep);
    setTimeout(() => {
      resetAllBoxScales();
      // No GSAP color manipulation here
    }, 50);
  };

  const currentStepData = steps[currentStep] || { array, variables: {}, comparison: null };
  const isSortedComplete =
    steps.length > 0 &&
    currentStep === steps.length - 1 &&
    (steps[steps.length - 1]?.finalGreenAnimation || steps[steps.length - 1]?.isFinalGreenStep);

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
              isPivotPlaced={currentStepData.pivotPlaced && currentStepData.pivotIndex === index}
              isSwapping={currentStepData.swapped && (currentStepData.i === index || currentStepData.swappedIndex === index)}
              isFound={currentStepData.pivotPlaced && currentStepData.pivotIndex === index}
              isSortedComplete={isSortedComplete}
              jIndex={currentStepData.comparingIndex === index ? currentStepData.comparingIndex : undefined}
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