import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/ArrayBox';

export default function InsertionSort({ array, isPlaying, onStepChange, onComplete }) {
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
  }, [currentStep, steps]);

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

  const generateSteps = () => {
    const steps = [];
    const workingArray = [...array];
    const n = workingArray.length;
    setCurrentStep(0);
    isPausedRef.current = false;

    steps.push({
      array: [...workingArray],
      description: 'Starting Insertion Sort'
    });

    for (let i = 1; i < n; i++) {
      let key = workingArray[i];
      let j = i - 1;

      steps.push({
        array: [...workingArray],
        activeIndex: i,
        comparingIndex: j,
        description: `Inserting ${key}`
      });

      while (j >= 0 && workingArray[j] > key) {
        workingArray[j + 1] = workingArray[j];
        j = j - 1;
        steps.push({
          array: [...workingArray],
          activeIndex: j + 1,
          comparingIndex: j,
          swapped: true,
          description: `Moving ${workingArray[j + 1]} to position ${j + 2}`
        });
      }

      workingArray[j + 1] = key;
      steps.push({
        array: [...workingArray],
        activeIndex: j + 1,
        description: `${key} placed at position ${j + 1}`
      });
    }

    // Final animation step
    steps.push({
      array: [...workingArray],
      description: 'Insertion Sort Complete!',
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

  const resetAllBoxColors = () => {
    if (!containerRef.current) return;
    const allBoxes = containerRef.current.querySelectorAll('[id^="i-"]');
    gsap.set(allBoxes, { backgroundColor: 'transparent' });
  };

  const startGSAPAnimation = () => {
    if (!containerRef.current || steps.length === 0) return;

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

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
        resetAllBoxColors();

        const { activeIndex, comparingIndex, swapped, isFinal } = step;

        if (isFinal) {
          const boxes = containerRef.current.querySelectorAll('[id^="i-"]');
          boxes.forEach((box, i) => {
            gsap.to(box, {
              backgroundColor: '#16a34a',
              scale: 1.15,
              duration: 0.05,
              ease: 'back.out(2)',
              delay: i * 0.05
            });
            gsap.to(box, {
              scale: 1,
              duration: 0.1,
              ease: 'power2.out',
              delay: i * 0.05 + 0.05
            });
          });

          tl.to(containerRef.current, {
            scale: 1.05,
            duration: 0.3,
            ease: 'back.out(1.7)'
          }, '+=0.2').to(containerRef.current, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
          });
        } else {
          if (activeIndex !== undefined) {
            const box = containerRef.current?.querySelector(`[id="i-${activeIndex}"]`);
            if (box) gsap.set(box, { backgroundColor: '#8b5cf6' });
          }

          if (comparingIndex !== undefined) {
            const box = containerRef.current?.querySelector(`[id="i-${comparingIndex}"]`);
            if (box) gsap.set(box, { backgroundColor: '#ef4444' });
          }

          if (swapped && activeIndex !== undefined && comparingIndex !== undefined) {
            const box1 = containerRef.current?.querySelector(`[id="i-${activeIndex}"]`);
            const box2 = containerRef.current?.querySelector(`[id="i-${comparingIndex}"]`);
            if (box1) gsap.set(box1, { backgroundColor: '#f97316' });
            if (box2) gsap.set(box2, { backgroundColor: '#f97316' });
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
    setTimeout(() => resetAllBoxColors(), 50);
  };

  const currentStepData = steps[currentStep] || { array, description: '' };

  return (
    <div className="space-y-6">
      <div ref={containerRef} className="flex justify-center gap-2 flex-wrap">
        {currentStepData.array.map((value, index) => (
          <div key={index} data-index={index}>
            <ArrayBox
              value={value}
              index={index}
              prefix="i"
              isActive={!currentStepData.isFinal && currentStepData.activeIndex === index}
              isComparing={!currentStepData.isFinal && currentStepData.comparingIndex === index}
              isSwapping={!currentStepData.isFinal && currentStepData.swapped && (currentStepData.activeIndex === index || currentStepData.comparingIndex === index)}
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
          Prev
        </button>

        <button
          onClick={() => goToStep(currentStep + 1)}
          disabled={currentStep >= steps.length - 1 || isAnimating}
          className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600/80 transition-colors"
        >
          Next
        </button>
      </div>

      <div className="text-center text-gray-300">
        <p>Step {currentStep + 1} of {steps.length}</p>
        <p className="text-sm mt-1">{currentStepData.description}</p>
      </div>
    </div>
  );
}
