import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../../Visualisation/ArrayBox';

export default function BubbleSort({ array, isPlaying, onStepChange, onComplete, speed = 1 }) {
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
        // Resume from current position
        resumeAnimation();
      } else {
        // Start new animation
        startGSAPAnimation();
      }
    } else if (!isPlaying && timelineRef.current) {
      // Pause the animation
      pauseAnimation();
    }
  }, [isPlaying, steps, isAnimating]);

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

  // Reset all box scales when steps change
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

    // Reset current step when generating new steps
    setCurrentStep(0);
    isPausedRef.current = false;

    steps.push({
      array: [...workingArray],
      description: 'Starting Bubble Sort',
      variables: { i: 0, j: 0, n },
      comparison: null
    });

    for (let i = 0; i < n - 1; i++) {
      // Add a step for the i loop iteration
      steps.push({
        array: [...workingArray],
        description: `Starting i loop iteration ${i}`,
        variables: { i, n },
        comparison: null
      });
      for (let j = 0; j < n - i - 1; j++) {
        steps.push({
          array: [...workingArray],
          activeIndex: j,
          comparingIndex: j + 1,
          description: `Comparing elements at positions ${j} and ${j + 1}`,
          variables: { i, j, n },
          comparison: `${workingArray[j]} vs ${workingArray[j + 1]}`
        });

        if (workingArray[j] > workingArray[j + 1]) {
          [workingArray[j], workingArray[j + 1]] = [workingArray[j + 1], workingArray[j]];
          steps.push({
            array: [...workingArray],
            activeIndex: j,
            comparingIndex: j + 1,
            swapped: true,
            description: `Swapped elements at positions ${j} and ${j + 1}`,
            variables: { i, j, n },
            comparison: `Swapped positions ${j} and ${j + 1}`
          });
        }
      }
    }

    steps.push({
      array: [...workingArray],
      description: 'Bubble Sort Complete!',
      variables: { i: n - 1, j: 0, n },
      comparison: 'Array is now sorted'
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

    // Kill any existing timeline
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // Reset all scales and positions before starting
    resetAllBoxScales();

    setIsAnimating(true);
    isPausedRef.current = false;

    // Create GSAP timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        isPausedRef.current = false;
        // Final celebration animation: scale up all boxes and container
        const allBoxes = containerRef.current?.querySelectorAll('[data-index] > div:last-child');
        if (allBoxes && allBoxes.length > 0) {
          allBoxes.forEach((box) => {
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
        }
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            scale: 1.05,
            duration: 0.3,
            ease: 'back.out(1.7)'
          });
          gsap.to(containerRef.current, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out',
            delay: 0.3
          });
        }
        if (onComplete) onComplete();
      }
    });

    timelineRef.current = tl;

    // Start from current step
    const startStep = currentStep;

    // Animate through each step starting from current step
    steps.slice(startStep).forEach((step, index) => {
      const actualIndex = startStep + index;
      const isSwapStep = step.swapped;
      const prevStep = actualIndex > 0 ? steps[actualIndex - 1] : null;

      tl.call(() => {
        if (isSwapStep && prevStep) {
          setCurrentStep(actualIndex - 1);
        } else {
          setCurrentStep(actualIndex);
        }
      })
      .to({}, { duration: 0.3 / speed });
      if (step.activeIndex !== undefined) {
        const activeBox = containerRef.current?.querySelector(`[data-index="${step.activeIndex}"] > div:last-child`);
        const comparingBox = containerRef.current?.querySelector(`[data-index="${step.comparingIndex}"] > div:last-child`);

        if (activeBox && comparingBox) {
          tl.set([activeBox, comparingBox], { scale: 1, x: 0 }, "<");
          tl.to([activeBox, comparingBox], {
            scale: 1.1,
            duration: 0.3 / speed,
            ease: "back.out(1.7)"
          }, `<${0.1 / speed}`);

          if (isSwapStep) {
            const activeRect = activeBox.getBoundingClientRect();
            const comparingRect = comparingBox.getBoundingClientRect();
            const distance = comparingRect.left - activeRect.left;

            tl.to(activeBox, {
              x: distance,
              duration: 0.6 / speed,
              ease: "power2.inOut"
            }, `>${0.2 / speed}`)
            .to(comparingBox, {
              x: -distance,
              duration: 0.6 / speed,
              ease: "power2.inOut"
            }, "<")
            .call(() => {
              setCurrentStep(actualIndex);
            })
            .to([activeBox, comparingBox], {
              x: 0,
              scale: 1,
              duration: 0.3 / speed,
              ease: "power2.out"
            }, `>${0.1 / speed}`);
          } else {
            tl.to([activeBox, comparingBox], {
              scale: 1,
              duration: 0.3 / speed,
              ease: "power2.out"
            }, `>${0.2 / speed}`);
          }
        }
      } else {
        tl.to({}, { duration: 0.5 / speed });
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
  const isSortedComplete = steps.length > 0 && currentStep === steps.length - 1;

  return (
    <div className="space-y-6">
      {/* Array Visualization */}
      <div ref={containerRef} className="flex justify-center gap-2 flex-wrap">
        {currentStepData.array.map((value, index) => (
          <div key={index} data-index={index}>
            <ArrayBox
              value={value}
              index={index}
              prefix="i"
              isActive={currentStepData.activeIndex === index}
              isComparing={currentStepData.comparingIndex === index}
              isSwapping={currentStepData.swapped && (currentStepData.activeIndex === index || currentStepData.comparingIndex === index)}
              isSortedComplete={isSortedComplete}
            />
          </div>
        ))}
      </div>

      {/* Controls */}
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

      {/* Step Info */}
      <div className="text-center text-gray-300">
        <p>Step {currentStep + 1} of {steps.length}</p>
        <p className="text-sm mt-1">{currentStepData.description}</p>
      </div>
    </div>
  );
}