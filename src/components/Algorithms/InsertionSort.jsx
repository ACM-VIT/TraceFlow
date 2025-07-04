import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/ArrayBox';

export default function InsertionSort({ array, isPlaying, onStepChange, onComplete, speed = 1, onTimelineStateChange = () => {}, onManualStep = () => {} }) {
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

  // Live update GSAP timeline speed when speed prop changes
  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.timeScale(speed);
    }
  }, [speed]);

  const resetAllBoxScales = () => {
    if (!containerRef.current) return;
    
    const allBoxes = containerRef.current.querySelectorAll('[data-index] > div:last-child');
    gsap.set(allBoxes, { scale: 1, x: 0, y: 0, opacity: 1 });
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
      description: 'Starting Insertion Sort - First element is considered sorted',
      variables: { i: 1, j: 0, key: workingArray[1], n },
      comparison: null,
      sortedBoundary: 0
    });
    
    for (let i = 1; i < n; i++) {
      const key = workingArray[i];
      
      steps.push({
        array: [...workingArray],
        keyIndex: i,
        key: key,
        extracting: true,
        description: `Extracting element ${key} from position ${i}`,
        variables: { i, j: i - 1, key, n },
        comparison: `Key element: ${key}`,
        sortedBoundary: i - 1
      });
      
      let j = i - 1;
      let insertPosition = i;

      while (j >= 0 && workingArray[j] > key) {
        steps.push({
          array: [...workingArray],
          keyIndex: i,
          comparingIndex: j,
          key: key,
          keyMovingToPosition: j,
          description: `Comparing ${workingArray[j]} with key ${key}`,
          variables: { i, j, key, n },
          comparison: `${workingArray[j]} > ${key} ? Yes - move key left`,
          sortedBoundary: i - 1
        });
        
        insertPosition = j;
        j--;
      }

      if (j >= 0) {
        steps.push({
          array: [...workingArray],
          keyIndex: i,
          comparingIndex: j,
          key: key,
          keyMovingToPosition: j + 1,
          foundPosition: true,
          description: `${workingArray[j]} <= ${key} - found correct position`,
          variables: { i, j, key, n },
          comparison: `${workingArray[j]} <= ${key} ? Yes - insert after this`,
          sortedBoundary: i - 1
        });
        insertPosition = j + 1;
      } else {
        steps.push({
          array: [...workingArray],
          keyIndex: i,
          key: key,
          keyMovingToPosition: 0,
          foundPosition: true,
          description: `Key ${key} is smallest - insert at beginning`,
          variables: { i, j, key, n },
          comparison: `Insert ${key} at position 0`,
          sortedBoundary: i - 1
        });
        insertPosition = 0;
      }
      
      if (insertPosition < i) {
        const arrayBeforeShift = [...workingArray];
        
        for (let k = i - 1; k >= insertPosition; k--) {
          workingArray[k + 1] = workingArray[k];
        }

        workingArray[insertPosition] = key;
        
        steps.push({
          array: arrayBeforeShift, 
          keyIndex: i,
          insertedIndex: insertPosition,
          key: key,
          shiftingAndInserting: true,
          shiftStart: insertPosition,
          shiftEnd: i - 1,
          description: `Inserting ${key} at position ${insertPosition} and shifting elements`,
          variables: { i, j, key, n },
          comparison: `Key ${key} being inserted, elements shifting right`,
          sortedBoundary: i - 1
        });
        
        steps.push({
          array: [...workingArray], 
          insertedIndex: insertPosition,
          key: key,
          description: `${key} successfully inserted at position ${insertPosition}`,
          variables: { i, j, key, n },
          comparison: `Key ${key} inserted, elements shifted right`,
          sortedBoundary: i,
          insertionComplete: true
        });
      } else {
        steps.push({
          array: [...workingArray],
          insertedIndex: insertPosition,
          key: key,
          description: `${key} already in correct position`,
          variables: { i, j, key, n },
          comparison: `No shifting needed`,
          sortedBoundary: i,
          noShiftNeeded: true
        });
      }
    }
    
    steps.push({
      array: [...workingArray],
      description: 'Insertion Sort Complete!',
      variables: { i: n, j: n - 1, key: null, n },
      comparison: 'Array is now sorted',
      sortedBoundary: n - 1,
      completed: true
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

    onTimelineStateChange(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        isPausedRef.current = false;
        onTimelineStateChange(false);
        
        // Final celebration animation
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

      if (step.keyIndex !== undefined) {
        const keyBox = containerRef.current?.querySelector(`[data-index="${step.keyIndex}"] > div:last-child`);
        const comparingBox = step.comparingIndex !== undefined ? containerRef.current?.querySelector(`[data-index="${step.comparingIndex}"] > div:last-child`) : null;

        if (keyBox) {
          tl.set(keyBox, { scale: 1 }, "<");

          if (step.extracting) {
            // Extract animation
            tl.to(keyBox, {
              scale: 1.3,
              y: -20,
              duration: 0.3,
              ease: "back.out(2)"
            }, "<")
            .to(keyBox, {
              scale: 1.1,
              y: 0,
              duration: 0.2,
              ease: "power2.out"
            });
          } else if (step.shiftingAndInserting) {
            // Shifting animation
            if (comparingBox) {
              tl.to(keyBox, {
                scale: 1.2,
                duration: 0.2,
                ease: "back.out(2)"
              }, "<")
              .to(comparingBox, {
                scale: 1.1,
                duration: 0.2,
                ease: "power2.out"
              }, "<")
              .to(keyBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              })
              .to(comparingBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              });
            }
          } else if (step.comparingIndex !== undefined) {
            // Comparison animation
            if (comparingBox) {
              tl.to(keyBox, {
                scale: 1.1,
                duration: 0.2,
                ease: "power2.out"
              }, "<")
              .to(comparingBox, {
                scale: 1.1,
                duration: 0.2,
                ease: "power2.out"
              }, "<")
              .to(keyBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              })
              .to(comparingBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              });
            }
          } else {
            // General key element animation
            tl.to(keyBox, {
              scale: 1.1,
              duration: 0.2,
              ease: "power2.out"
            }, "<")
            .to(keyBox, {
              scale: 1,
              duration: 0.2,
              ease: "power2.out"
            });
          }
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

  const isSortedComplete = steps.length > 0 && currentStep === steps.length - 1;

  return (
    <div className="space-y-8">
      <div ref={containerRef} className="flex justify-center gap-2 flex-wrap">
        {currentStepData.array.map((value, index) => (
          <div key={index} data-index={index}>
            <ArrayBox
              value={value}
              index={index}
              prefix="i"
              isActive={currentStepData.keyIndex === index && currentStepData.extracting}
              isComparing={currentStepData.comparingIndex === index}
              isPivot={currentStepData.keyIndex === index && (currentStepData.keyMovingToPosition !== undefined || currentStepData.shiftingAndInserting)}
              isFound={currentStepData.shiftingAndInserting && currentStepData.insertedIndex === index}
              isSwapping={currentStepData.shiftingAndInserting && currentStepData.shiftStart !== undefined && currentStepData.shiftEnd !== undefined && index >= currentStepData.shiftStart && index <= currentStepData.shiftEnd && index !== currentStepData.keyIndex}
              isSortedComplete={isSortedComplete}
            />
          </div>
        ))}
      </div>

      <div className="h-16"></div>

      {currentStepData.sortedBoundary !== undefined && (
        <div className="text-center text-gray-300 text-sm">
          <div className="flex justify-center gap-6">
            <span className="text-green-400">Sorted portion: indices 0 to {currentStepData.sortedBoundary}</span>
            {currentStepData.key && (
              <span className="text-yellow-400">Key: {currentStepData.key}</span>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => goToStep(currentStep - 1)}
          disabled={currentStep === 0 || isAnimating}
          className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600/80 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        
        <button
          onClick={() => goToStep(currentStep + 1)}
          disabled={currentStep >= steps.length - 1 || isAnimating}
          className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600/80 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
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