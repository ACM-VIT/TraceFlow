import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/ArrayBox';

export default function MergeSort({ array, isPlaying, onStepChange, onComplete, speed = 1, onTimelineStateChange = () => {}, onManualStep = () => {} }) {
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
    isPausedRef.current = false;
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    steps.push({
      array: [...workingArray],
      l: 0,
      r: workingArray.length - 1,
      description: 'Starting Merge Sort',
      variables: { l: 0, r: workingArray.length - 1 },
      starting: true,
    });
    const mergeSort = (arr, l, r) => {
      if (l < r) {
        const m = Math.floor((l + r) / 2);
        steps.push({
          array: [...arr],
          l, m, r,
          splitting: true,
          leftIndices: Array.from({length: m - l + 1}, (_, i) => l + i),
          rightIndices: Array.from({length: r - m}, (_, i) => m + 1 + i),
          description: `Splitting subarray [${l}, ${r}] into [${l}, ${m}] and [${m + 1}, ${r}]`,
          variables: { l, m, r }
        });
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
      }
    };
    const merge = (arr, l, m, r) => {
      const left = arr.slice(l, m + 1);
      const right = arr.slice(m + 1, r + 1);
      let leftIdx = 0, rightIdx = 0, k = l;
      let leftIndices = [];
      let rightIndices = [];
      for (let idx = l; idx <= m; idx++) leftIndices.push(idx);
      for (let idx = m + 1; idx <= r; idx++) rightIndices.push(idx);
      steps.push({
        array: [...arr],
        l, m, r,
        merging: true,
        leftIndices: [...leftIndices],
        rightIndices: [...rightIndices],
        description: `Merging subarrays [${l}, ${m}] and [${m + 1}, ${r}]`,
        variables: { l, m, r }
      });
      while (leftIdx < left.length && rightIdx < right.length) {
        steps.push({
          array: [...arr],
          l, m, r,
          leftIdx: l + leftIdx,
          rightIdx: m + 1 + rightIdx,
          comparing: true,
          leftIndices: [...leftIndices],
          rightIndices: [...rightIndices],
          description: `Comparing ${left[leftIdx]} and ${right[rightIdx]}`,
          variables: { l, m, r, leftIdx: l + leftIdx, rightIdx: m + 1 + rightIdx }
        });
        if (left[leftIdx] <= right[rightIdx]) {
          arr[k] = left[leftIdx];
          leftIndices = leftIndices.filter(idx => idx !== (l + leftIdx));
          steps.push({
            array: [...arr],
            l, m, r,
            mergedIdx: k,
            fromLeft: true,
            leftIndices: [...leftIndices],
            rightIndices: [...rightIndices],
            description: `Placed ${left[leftIdx]} at index ${k}`,
            variables: { l, m, r, k }
          });
          leftIdx++;
        } else {
          arr[k] = right[rightIdx];
          rightIndices = rightIndices.filter(idx => idx !== (m + 1 + rightIdx));
          steps.push({
            array: [...arr],
            l, m, r,
            mergedIdx: k,
            fromRight: true,
            leftIndices: [...leftIndices],
            rightIndices: [...rightIndices],
            description: `Placed ${right[rightIdx]} at index ${k}`,
            variables: { l, m, r, k }
          });
          rightIdx++;
        }
        k++;
      }
      while (leftIdx < left.length) {
        arr[k] = left[leftIdx];
        leftIndices = leftIndices.filter(idx => idx !== (l + leftIdx));
        steps.push({
          array: [...arr],
          l, m, r,
          mergedIdx: k,
          fromLeft: true,
          leftIndices: [...leftIndices],
          rightIndices: [...rightIndices],
          description: `Placed ${left[leftIdx]} at index ${k}`,
          variables: { l, m, r, k }
        });
        leftIdx++;
        k++;
      }
      while (rightIdx < right.length) {
        arr[k] = right[rightIdx];
        rightIndices = rightIndices.filter(idx => idx !== (m + 1 + rightIdx));
        steps.push({
          array: [...arr],
          l, m, r,
          mergedIdx: k,
          fromRight: true,
          leftIndices: [...leftIndices],
          rightIndices: [...rightIndices],
          description: `Placed ${right[rightIdx]} at index ${k}`,
          variables: { l, m, r, k }
        });
        rightIdx++;
        k++;
      }
    };
    mergeSort(workingArray, 0, workingArray.length - 1);
    steps.push({
      array: [...workingArray],
      description: 'Merge Sort Complete!',
      completed: true,
      variables: { n: workingArray.length },
      isFinalGreenStep: true
    });
    setSteps(steps);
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

      if (step.comparing) {
        const leftBox = step.leftIdx !== undefined ? containerRef.current?.querySelector(`[data-index="${step.leftIdx}"] > div:last-child`) : null;
        const rightBox = step.rightIdx !== undefined ? containerRef.current?.querySelector(`[data-index="${step.rightIdx}"] > div:last-child`) : null;

        if (leftBox && rightBox) {
          tl.set(leftBox, { scale: 1 }, "<");
          tl.set(rightBox, { scale: 1 }, "<");

          tl.to(leftBox, {
            scale: 1.1,
            duration: 0.2,
            ease: "power2.out"
          }, "<")
          .to(rightBox, {
            scale: 1.1,
            duration: 0.2,
            ease: "power2.out"
          }, "<")
          .to(leftBox, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
          })
          .to(rightBox, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
          });
        }
      } else if (step.mergedIdx !== undefined) {
        const mergedBox = containerRef.current?.querySelector(`[data-index="${step.mergedIdx}"] > div:last-child`);
        if (mergedBox) {
          tl.set(mergedBox, { scale: 1 }, "<")
          .to(mergedBox, {
            scale: 1.2,
            duration: 0.2,
            ease: "back.out(2)"
          }, "<")
          .to(mergedBox, {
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
              isActive={currentStepData.leftIdx === index || currentStepData.rightIdx === index}
              isComparing={currentStepData.comparing && (currentStepData.leftIdx === index || currentStepData.rightIdx === index)}
              isMerged={currentStepData.mergedIdx === index}
              isLeftSubarray={currentStepData.leftIndices && currentStepData.leftIndices.includes(index)}
              isRightSubarray={currentStepData.rightIndices && currentStepData.rightIndices.includes(index)}
              isSorted={currentStepData.completed}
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