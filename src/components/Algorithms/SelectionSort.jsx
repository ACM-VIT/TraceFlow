// ... (unchanged imports and initial setup)
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/ArrayBox';

export default function SelectionSort({ array, isPlaying, onStepChange, onComplete }) {
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    generateSteps();
  }, [array]);

  useEffect(() => {
    if (onStepChange) {
      onStepChange(steps[currentStep] || null);
    }
  }, [currentStep, steps, onStepChange]);

  useEffect(() => {
    if (isPlaying && !isAnimating && steps.length > 0) {
      if (isPausedRef.current) {
        resumeAnimation();
      } else {
        startGSAPAnimation();
      }
    } else if (!isPlaying && timelineRef.current) {
      pauseAnimation();
    }
  }, [isPlaying, steps, isAnimating]);

  useEffect(() => {
    resetAllBoxScales();
  }, [steps, currentStep]);

  const resetAllBoxScales = () => {
    if (!containerRef.current) return;
    const allBoxes = containerRef.current.querySelectorAll('[data-index] > div:last-child');
    gsap.set(allBoxes, { scale: 1, x: 0 });
  };

  const generateSteps = () => {
    const steps = [];
    const workingArray = [...array];
    const n = workingArray.length;

    setCurrentStep(0);
    setIsAnimating(false);
    isPausedRef.current = false;

    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }

    steps.push({
      array: [...workingArray],
      description: 'Starting Selection Sort',
      variables: { i: 0, j: 0, minIndex: 0, n },
      comparison: null
    });

    for (let i = 0; i < n - 1; i++) {
      let minIndex = i;
      steps.push({
        array: [...workingArray],
        activeIndex: i,
        minIndex: minIndex,
        description: `Finding minimum element from position ${i} onwards`,
        variables: { i, j: i + 1, minIndex, n },
        comparison: `Current minimum: ${workingArray[minIndex]} at index ${minIndex}`
      });

      for (let j = i + 1; j < n; j++) {
        steps.push({
          array: [...workingArray],
          activeIndex: i,
          comparingIndex: j,
          minIndex: minIndex,
          description: `Comparing element at position ${j} with current minimum`,
          variables: { i, j, minIndex, n },
          comparison: `${workingArray[j]} < ${workingArray[minIndex]} ?`
        });

        if (workingArray[j] < workingArray[minIndex]) {
          minIndex = j;
          steps.push({
            array: [...workingArray],
            activeIndex: i,
            comparingIndex: j,
            minIndex: minIndex,
            foundNewMin: true,
            description: `Found new minimum: ${workingArray[j]} at position ${j}`,
            variables: { i, j, minIndex, n },
            comparison: `New minimum found: ${workingArray[minIndex]}`
          });
        }
      }

      if (minIndex !== i) {
        [workingArray[i], workingArray[minIndex]] = [workingArray[minIndex], workingArray[i]];
        steps.push({
          array: [...workingArray],
          activeIndex: i,
          minIndex: minIndex,
          swapped: true,
          description: `Swapped ${workingArray[i]} and ${workingArray[minIndex]}`,
          variables: { i, j: n, minIndex, n },
          comparison: `Swapped positions ${i} and ${minIndex}`
        });
      } else {
        steps.push({
          array: [...workingArray],
          activeIndex: i,
          minIndex: minIndex,
          noSwapNeeded: true,
          description: `No swap needed - element ${workingArray[i]} is already in correct position`,
          variables: { i, j: n, minIndex, n },
          comparison: `Element already in correct position`
        });
      }
    }

    steps.push({
      array: [...workingArray],
      description: 'Selection Sort Complete!',
      variables: { i: n - 1, j: n, minIndex: n - 1, n },
      comparison: 'Array is now sorted',
      isFinalGreenStep: true
    });

    setSteps(steps);
  };

  const pauseAnimation = () => {
    if (timelineRef.current) {
      timelineRef.current.pause();
      isPausedRef.current = true;
      setIsAnimating(false);
    }
  };

  const resumeAnimation = () => {
    if (timelineRef.current && isPausedRef.current) {
      timelineRef.current.resume();
      isPausedRef.current = false;
      setIsAnimating(true);
    }
  };

  const startGSAPAnimation = () => {
    if (!containerRef.current || steps.length === 0) return;

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    resetAllBoxScales();
    setIsAnimating(true);
    isPausedRef.current = false;

    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        isPausedRef.current = false;
        if (onComplete) onComplete();
      }
    });

    timelineRef.current = tl;
    const startStep = currentStep;

    steps.slice(startStep).forEach((step, index) => {
      const actualIndex = startStep + index;

      tl.call(() => {
        setCurrentStep(actualIndex);

        const allBoxes = containerRef.current?.querySelectorAll('[id^="i-"]');
        allBoxes?.forEach((box) => {
          gsap.set(box, { backgroundColor: 'transparent' });
        });

        const { activeIndex, comparingIndex, minIndex, foundNewMin, swapped, isFinalGreenStep } = step;

        if (activeIndex !== undefined) {
          const box = containerRef.current?.querySelector(`[id="i-${activeIndex}"]`);
          if (box) gsap.set(box, { backgroundColor: '#8b5cf6' });
        }

        if (comparingIndex !== undefined) {
          const box = containerRef.current?.querySelector(`[id="i-${comparingIndex}"]`);
          if (box) gsap.set(box, { backgroundColor: '#ef4444' });
        }

        if (minIndex !== undefined && minIndex !== activeIndex) {
          const box = containerRef.current?.querySelector(`[id="i-${minIndex}"]`);
          if (box) gsap.set(box, { backgroundColor: '#3b82f6' });
        }

        if (foundNewMin) {
          const box = containerRef.current?.querySelector(`[id="i-${minIndex}"]`);
          if (box) gsap.set(box, { backgroundColor: '#eab308' });
        }

        if (swapped) {
          const box1 = containerRef.current?.querySelector(`[id="i-${activeIndex}"]`);
          const box2 = containerRef.current?.querySelector(`[id="i-${minIndex}"]`);
          if (box1) gsap.set(box1, { backgroundColor: '#f97316' });
          if (box2) gsap.set(box2, { backgroundColor: '#f97316' });
        }

        // ✅ Final green animation update: turn green one-by-one and pop
        if (isFinalGreenStep) {
          const allBoxes = containerRef.current?.querySelectorAll('[id^="i-"]');
          if (allBoxes && allBoxes.length) {
            tl.to(allBoxes, {
              backgroundColor: '#16a34a',
              scale: 1.15,
              duration: 0.08,
              ease: 'back.out(2)',
              stagger: 0.05
            })
            .to(allBoxes, {
              scale: 1,
              duration: 0.08,
              ease: 'power2.out',
              stagger: 0.05
            })
            .to(containerRef.current, {
              scale: 1.05,
              duration: 0.3,
              ease: 'back.out(1.7)'
            }, '+=0.2')
            .to(containerRef.current, {
              scale: 1,
              duration: 0.3,
              ease: 'power2.out'
            });
          }
        }
      }).to({}, { duration: 0.8 });
    });
  };

  const goToStep = (step) => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    setIsAnimating(false);
    isPausedRef.current = false;

    const newStep = Math.max(0, Math.min(step, steps.length - 1));
    setCurrentStep(newStep);

    setTimeout(() => {
      resetAllBoxScales();

      const allBoxes = containerRef.current?.querySelectorAll('[id^="i-"]');
      allBoxes?.forEach((box) => {
        gsap.set(box, { backgroundColor: 'transparent' });
      });

      const step = steps[newStep];
      if (!step) return;

      const { activeIndex, comparingIndex, minIndex, foundNewMin, swapped, isFinalGreenStep } = step;

      if (activeIndex !== undefined) {
        const box = containerRef.current?.querySelector(`[id="i-${activeIndex}"]`);
        if (box) gsap.set(box, { backgroundColor: '#8b5cf6' });
      }

      if (comparingIndex !== undefined) {
        const box = containerRef.current?.querySelector(`[id="i-${comparingIndex}"]`);
        if (box) gsap.set(box, { backgroundColor: '#ef4444' });
      }

      if (minIndex !== undefined && minIndex !== activeIndex) {
        const box = containerRef.current?.querySelector(`[id="i-${minIndex}"]`);
        if (box) gsap.set(box, { backgroundColor: '#3b82f6' });
      }

      if (foundNewMin) {
        const box = containerRef.current?.querySelector(`[id="i-${minIndex}"]`);
        if (box) gsap.set(box, { backgroundColor: '#eab308' });
      }

      if (swapped) {
        const box1 = containerRef.current?.querySelector(`[id="i-${activeIndex}"]`);
        const box2 = containerRef.current?.querySelector(`[id="i-${minIndex}"]`);
        if (box1) gsap.set(box1, { backgroundColor: '#f97316' });
        if (box2) gsap.set(box2, { backgroundColor: '#f97316' });
      }

      if (isFinalGreenStep) {
        allBoxes?.forEach((box) => {
          gsap.set(box, { backgroundColor: '#16a34a' });
        });
      }
    }, 50);
  };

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
