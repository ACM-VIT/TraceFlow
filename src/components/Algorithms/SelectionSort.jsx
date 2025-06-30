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
      isFinal: true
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
      }).to({}, { duration: 0.8 });

      const allBoxes = containerRef.current?.querySelectorAll('[data-index] > div:last-child');

      if (step.activeIndex !== undefined) {
        const activeBox = containerRef.current?.querySelector(`[data-index="${step.activeIndex}"] > div:last-child`);
        if (activeBox) {
          tl.to(activeBox, { scale: 1.1, duration: 0.3, ease: 'back.out(1.7)' }, '<');
        }
      }

      if (step.comparingIndex !== undefined) {
        const comparingBox = containerRef.current?.querySelector(`[data-index="${step.comparingIndex}"] > div:last-child`);
        if (comparingBox) {
          tl.to(comparingBox, { scale: 1.15, duration: 0.3, ease: 'back.out(1.7)' }, '<');
        }
      }

      if (step.minIndex !== undefined && step.minIndex !== step.activeIndex) {
        const minBox = containerRef.current?.querySelector(`[data-index="${step.minIndex}"] > div:last-child`);
        if (minBox) {
          tl.to(minBox, { scale: 1.05, duration: 0.3, ease: 'back.out(1.7)' }, '<');
        }
      }

      if (step.foundNewMin) {
        const newMinBox = containerRef.current?.querySelector(`[data-index="${step.minIndex}"] > div:last-child`);
        if (newMinBox) {
          tl.to(newMinBox, { scale: 1.2, duration: 0.4, ease: 'back.out(2)' }, '<')
            .to(newMinBox, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
        }
      }

      if (step.swapped) {
        const activeBox = containerRef.current?.querySelector(`[data-index="${step.activeIndex}"] > div:last-child`);
        const minBox = containerRef.current?.querySelector(`[data-index="${step.minIndex}"] > div:last-child`);

        if (activeBox && minBox) {
          const activeRect = activeBox.getBoundingClientRect();
          const minRect = minBox.getBoundingClientRect();
          const distance = minRect.left - activeRect.left;

          tl.to([activeBox, minBox], { scale: 1.2, duration: 0.3, ease: 'back.out(1.7)' }, '<')
            .to(activeBox, { x: distance, duration: 0.6, ease: 'power2.inOut' }, '>-0.1')
            .to(minBox, { x: -distance, duration: 0.6, ease: 'power2.inOut' }, '<')
            .to([activeBox, minBox], { scale: 1, duration: 0.3, ease: 'power2.out' }, '>-0.2');
        }
      }

      if (step.isFinal && allBoxes) {
        const sortedIndices = [...Array(allBoxes.length).keys()];
        sortedIndices.forEach((i, idx) => {
          const boxInner = containerRef.current?.querySelector(`[id="i-${i}"]`);
          if (boxInner) {
            tl.to(boxInner, {
              backgroundColor: '#16a34a',
              scale: 1.15,
              duration: 0.05,
              ease: 'back.out(2)'
            }, `+=${idx * 0.0001}`)
              .to(boxInner, {
                scale: 1,
                duration: 0.1,
                ease: 'power2.out'
              }, '>-0.1');
          }
        });

        // Final pop after all turn green
        tl.to(containerRef.current, {
          scale: 1.05,
          duration: 0.3,
          ease: 'back.out(1.7)'
        }, '+=0.2').to(containerRef.current, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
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
              isActive={currentStepData.activeIndex === index}
              isComparing={currentStepData.comparingIndex === index}
              isPivot={currentStepData.minIndex === index && currentStepData.minIndex !== currentStepData.activeIndex}
              isSwapping={currentStepData.swapped && (currentStepData.activeIndex === index || currentStepData.minIndex === index)}
              isFound={currentStepData.foundNewMin && currentStepData.minIndex === index}
              isFinal={currentStepData.isFinal}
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