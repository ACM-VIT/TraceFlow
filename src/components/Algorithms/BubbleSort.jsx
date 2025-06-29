import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/ArrayBox';

export default function BubbleSort({ array, isPlaying, onStepChange, onComplete }) {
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
            description: `Swapped ${workingArray[j]} and ${workingArray[j + 1]}`,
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
        if (onComplete) onComplete();
      }
    });
    
    timelineRef.current = tl;
    
    // Start from current step
    const startStep = currentStep;
    
    // Animate through each step starting from current step
    steps.slice(startStep).forEach((step, index) => {
      const actualIndex = startStep + index;
      
      tl.call(() => {
        setCurrentStep(actualIndex);
      })
      .to({}, { duration: 0.8 }); // Pause between steps
      
      // Add special animations for comparisons and swaps
      if (step.activeIndex !== undefined) {
        const activeBox = containerRef.current?.querySelector(`[data-index="${step.activeIndex}"] > div:last-child`);
        const comparingBox = containerRef.current?.querySelector(`[data-index="${step.comparingIndex}"] > div:last-child`);
        
        if (activeBox && comparingBox) {
          // Reset scales and positions first
          tl.set([activeBox, comparingBox], { scale: 1, x: 0 }, "<");
          
          // Highlight comparison with clean scale animation
          tl.to([activeBox, comparingBox], {
            scale: 1.1,
            duration: 0.3,
            ease: "back.out(1.7)"
          }, "<");
          
          // If swapped, animate the swap
          if (step.swapped) {
            const activeRect = activeBox.getBoundingClientRect();
            const comparingRect = comparingBox.getBoundingClientRect();
            const distance = comparingRect.left - activeRect.left;
            
            // Animate the swap movement
            tl.to(activeBox, {
              x: distance,
              duration: 0.5,
              ease: "power2.inOut"
            }, ">-0.1")
            .to(comparingBox, {
              x: -distance,
              duration: 0.5,
              ease: "power2.inOut"
            }, "<")
            // Don't snap back to x: 0 immediately - let it settle naturally
            .to([activeBox, comparingBox], {
              scale: 1,
              duration: 0.2,
              ease: "power2.out"
            }, ">-0.2");
          } else {
            // Just scale back down if no swap
            tl.to([activeBox, comparingBox], {
              scale: 1,
              duration: 0.3,
              ease: "power2.out"
            });
          }
        }
      }
    });
  };

  const goToStep = (step) => {
    // Kill any running animation
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    
    setIsAnimating(false);
    isPausedRef.current = false;
    
    const newStep = Math.max(0, Math.min(step, steps.length - 1));
    setCurrentStep(newStep);
    
    // Reset all scales when manually changing steps
    setTimeout(() => {
      resetAllBoxScales();
    }, 50);
  };

  const currentStepData = steps[currentStep] || { array, variables: {}, comparison: null };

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

      {/* Step Info */}
      <div className="text-center text-gray-300">
        <p>Step {currentStep + 1} of {steps.length}</p>
        <p className="text-sm mt-1">{currentStepData.description}</p>
      </div>
    </div>
  );
}