import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/ArrayBox';

export default function LinearSearch({ array, searchValue, isPlaying, onStepChange, onComplete }) {
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    if (searchValue) {
      generateSteps();
    }
  }, [array, searchValue]);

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
    gsap.set(allBoxes, { scale: 1 });
  };

  const generateSteps = () => {
    const steps = [];
    const target = parseInt(searchValue);
    
    setCurrentStep(0);
    isPausedRef.current = false;
    
    steps.push({
      array: [...array],
      description: `Starting Linear Search for ${target}`,
      variables: { i: 0, target, length: array.length },
      comparison: null
    });
    
    for (let i = 0; i < array.length; i++) {
      steps.push({
        array: [...array],
        activeIndex: i,
        description: `Checking element at index ${i}`,
        variables: { i, target, length: array.length },
        comparison: `${array[i]} == ${target} ?`,
        found: array[i] === target
      });
      
      if (array[i] === target) {
        steps.push({
          array: [...array],
          activeIndex: i,
          found: true,
          description: `Found ${target} at index ${i}!`,
          variables: { i, target, length: array.length },
          comparison: `Match found!`
        });
        break;
      }
    }
    
    if (!steps.some(step => step.found)) {
      steps.push({
        array: [...array],
        description: `${target} not found in array`,
        variables: { i: array.length, target, length: array.length },
        comparison: 'Element not found'
      });
    }
    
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
      })
      .to({}, { duration: 0.8 }); 

      if (step.activeIndex !== undefined) {
        const activeBox = containerRef.current?.querySelector(`[data-index="${step.activeIndex}"] > div:last-child`);
        
        if (activeBox) {
          tl.set(activeBox, { scale: 1 }, "<");
          
          if (step.found) {
            tl.to(activeBox, {
              scale: 1.3,
              duration: 0.4,
              ease: "back.out(2)"
            }, "<")
            .to(activeBox, {
              scale: 1.1,
              duration: 0.3,
              ease: "power2.out"
            });
          } else {
            tl.to(activeBox, {
              scale: 1.15,
              duration: 0.3,
              ease: "power2.out"
            }, "<")
            .to(activeBox, {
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
              isActive={currentStepData.activeIndex === index && !currentStepData.found}
              isFound={currentStepData.found && currentStepData.activeIndex === index}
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