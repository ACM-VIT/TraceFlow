import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../../Visualisation/ArrayBox';

export default function BinarySearch({ array, searchValue, isPlaying, onStepChange, onComplete, speed = 1 }) {
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const timelineRef = useRef(null);
  const celebrationTimelineRef = useRef(null);
  const containerRef = useRef(null);
  const isPausedRef = useRef(false);
  const fadedElementsRef = useRef(new Set());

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
    resetBoxStylesWithPersistence();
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

  const resetBoxStylesWithPersistence = () => {
    if (!containerRef.current) return;

    const allBoxes = containerRef.current.querySelectorAll('[data-index] > div:last-child');
    allBoxes.forEach((box, index) => {
      gsap.set(box, { scale: 1 });

      const shouldBeFaded = fadedElementsRef.current.has(index);
      gsap.set(box, { opacity: shouldBeFaded ? 0.3 : 1 });
    });
  };

  const generateSteps = () => {
    const steps = [];
    const target = parseInt(searchValue);
    const sortedArray = [...array].sort((a, b) => a - b);

    setCurrentStep(0);
    isPausedRef.current = false;
    setIsCelebrating(false);
    fadedElementsRef.current.clear();

    steps.push({
      array: [...sortedArray],
      description: `Starting Binary Search for ${target} (Array sorted first)`,
      variables: { left: 0, right: sortedArray.length - 1, mid: null, target },
      comparison: null,
      isSorted: true
    });

    let left = 0;
    let right = sortedArray.length - 1;
    let found = false;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);

      steps.push({
        array: [...sortedArray],
        leftIndex: left,
        rightIndex: right,
        midIndex: mid,
        description: `Setting search range: left=${left}, right=${right}, mid=${mid}`,
        variables: { left, right, mid, target },
        comparison: `Checking middle element: ${sortedArray[mid]}`,
        searchRange: { left, right, mid }
      });

      steps.push({
        array: [...sortedArray],
        leftIndex: left,
        rightIndex: right,
        midIndex: mid,
        comparing: true,
        description: `Comparing ${sortedArray[mid]} with target ${target}`,
        variables: { left, right, mid, target },
        comparison: `${sortedArray[mid]} == ${target} ?`
      });

      if (sortedArray[mid] === target) {
        steps.push({
          array: [...sortedArray],
          leftIndex: left,
          rightIndex: right,
          midIndex: mid,
          found: true,
          foundIndex: mid,
          description: `Found ${target} at index ${mid}!`,
          variables: { left, right, mid, target },
          comparison: `Match found!`
        });
        found = true;
        break;
      } else if (sortedArray[mid] < target) {
        steps.push({
          array: [...sortedArray],
          leftIndex: left,
          rightIndex: right,
          midIndex: mid,
          eliminateLeft: true,
          description: `${sortedArray[mid]} < ${target}, search right half`,
          variables: { left, right, mid, target },
          comparison: `${sortedArray[mid]} < ${target}, eliminate left half`
        });
        left = mid + 1;
      } else {
        steps.push({
          array: [...sortedArray],
          leftIndex: left,
          rightIndex: right,
          midIndex: mid,
          eliminateRight: true,
          description: `${sortedArray[mid]} > ${target}, search left half`,
          variables: { left, right, mid, target },
          comparison: `${sortedArray[mid]} > ${target}, eliminate right half`
        });
        right = mid - 1;
      }
    }

    if (!found) {
      steps.push({
        array: [...sortedArray],
        description: `${target} not found in array`,
        variables: { left, right, mid: null, target },
        comparison: 'Element not found - search space exhausted'
      });
    }

    setSteps(steps);
  };

  // Existing celebration animation function for found elements
  const startCelebrationAnimation = (foundIndex) => {
    if (foundIndex === undefined || isCelebrating) return;

    setIsCelebrating(true);

    // Kill any existing celebration animation
    if (celebrationTimelineRef.current) {
      celebrationTimelineRef.current.kill();
    }

    // Find the container and then look for the ArrayBox inside it
    const containerElement = containerRef.current?.querySelector(`[data-index="${foundIndex}"]`);
    
    if (!containerElement) {
      console.log("Container element not found for index:", foundIndex);
      setIsCelebrating(false);
      return;
    }

    // Use the ID to directly target the visual box element
    let arrayBoxElement = containerElement.querySelector(`#i-${foundIndex}`);

    if (!arrayBoxElement) {
      console.log("ArrayBox element not found for ID: i-" + foundIndex);
      setIsCelebrating(false);
      return;
    }

    console.log("Starting celebration animation on element:", arrayBoxElement);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsCelebrating(false);
        // Reset the element to normal state
        gsap.set(arrayBoxElement, {
          scale: 1,
          rotation: 0,
          x: 0,
          boxShadow: '',
          filter: 'brightness(1)'
        });
      }
    });

    celebrationTimelineRef.current = tl;

    // Initial success flash
    tl.to(arrayBoxElement, {
  scale: 1.1,
  rotation: 5,
  boxShadow: '0 0 12px rgba(34, 197, 94, 0.3)',
  filter: 'brightness(1.3)',
  duration: 0.1,
  ease: "power2.out"
})
.to(arrayBoxElement, {
  rotation: -6,
  filter: 'brightness(1.1)',
  duration: 0.1,
  ease: "power2.inOut"
})
.to(arrayBoxElement, {
  rotation: 8,
  filter: 'brightness(1.4)',
  boxShadow: '0 0 15px rgba(34, 197, 94, 0.4)',
  duration: 0.1,
  ease: "power2.inOut"
})
.to(arrayBoxElement, {
  rotation: -9,
  filter: 'brightness(1.1)',
  duration: 0.1,
  ease: "power2.inOut"
})
.to(arrayBoxElement, {
  rotation: 10,
  filter: 'brightness(1.5)',
  boxShadow: '0 0 18px rgba(34, 197, 94, 0.4)',
  duration: 0.1,
  ease: "power2.inOut"
})
.to(arrayBoxElement, {
  rotation: -10,
  x: -8,
  scale: 1.12,
  filter: 'brightness(1.3)',
  duration: 0.15,
  ease: "bounce.out"
})
.to(arrayBoxElement, {
  rotation: 10,
  x: 8,
  filter: 'brightness(1.5)',
  boxShadow: '0 0 18px rgba(34, 197, 94, 0.5)',
  duration: 0.15,
  ease: "bounce.out"
})
.to(arrayBoxElement, {
  rotation: -8,
  x: -6,
  filter: 'brightness(1.2)',
  duration: 0.12,
  ease: "bounce.out"
})
.to(arrayBoxElement, {
  rotation: 6,
  x: 5,
  filter: 'brightness(1.4)',
  boxShadow: '0 0 15px rgba(34, 197, 94, 0.4)',
  duration: 0.12,
  ease: "bounce.out"
})
.to(arrayBoxElement, {
  rotation: 0,
  x: 0,
  scale: 1.1,
  filter: 'brightness(1.2)',
  boxShadow: '0 0 10px rgba(34, 197, 94, 0.3)',
  duration: 0.3,
  ease: "back.out(1.7)"
})
.to(arrayBoxElement, {
  scale: 1,
  filter: 'brightness(1)',
  boxShadow: '',
  duration: 0.3,
  ease: "power2.out"
});

  };

  // NEW "NOT FOUND" ANIMATION FUNCTION
  const startNotFoundAnimation = () => {
    if (isCelebrating) return;
    
    setIsCelebrating(true);

    // Kill any existing celebration animation
    if (celebrationTimelineRef.current) {
      celebrationTimelineRef.current.kill();
    }

    // Get all array box elements
    const allBoxElements = [];
    for (let i = 0; i < array.length; i++) {
      const containerElement = containerRef.current?.querySelector(`[data-index="${i}"]`);
      const arrayBoxElement = containerElement?.querySelector(`#i-${i}`);
      if (arrayBoxElement) {
        allBoxElements.push(arrayBoxElement);
      }
    }

    if (allBoxElements.length === 0) {
      setIsCelebrating(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsCelebrating(false);
        // Reset all elements to normal state
        allBoxElements.forEach(element => {
          gsap.set(element, {
            scale: 1,
            rotation: 0,
            x: 0,
            boxShadow: '',
            filter: 'brightness(1)'
          });
        });
      }
    });

    celebrationTimelineRef.current = tl;

    // PHASE 1: Wave sweep through all elements (left to right)
    allBoxElements.forEach((element, index) => {
      // Each element lights up briefly with red glow, then dims
      tl.to(element, {
        boxShadow: '0 0 20px rgba(239, 68, 68, 0.8)',
        filter: 'brightness(1.5)',
        scale: 1.1,
        duration: 0.15,
        ease: "power2.out"
      }, index * 0.1) // Stagger the wave effect
      .to(element, {
        boxShadow: '0 0 8px rgba(239, 68, 68, 0.4)',
        filter: 'brightness(0.8)',
        scale: 1,
        duration: 0.2,
        ease: "power2.inOut"
      }, index * 0.1 + 0.15);
    });

    // PHASE 2: Collective "no luck" shake animation
    // Wait for wave to complete, then shake all together
    const waveCompleteTime = (allBoxElements.length - 1) * 0.1 + 0.35;
    
    // Shake all elements together
    tl.to(allBoxElements, {
      x: -8,
      rotation: -3,
      boxShadow: '0 0 15px rgba(239, 68, 68, 0.6)',
      filter: 'brightness(1.2)',
      duration: 0.1,
      ease: "power2.inOut"
    }, waveCompleteTime)
    .to(allBoxElements, {
      x: 10,
      rotation: 4,
      filter: 'brightness(0.9)',
      duration: 0.1,
      ease: "power2.inOut"
    })
    .to(allBoxElements, {
      x: -12,
      rotation: -5,
      filter: 'brightness(1.3)',
      boxShadow: '0 0 20px rgba(239, 68, 68, 0.7)',
      duration: 0.1,
      ease: "power2.inOut"
    })
    .to(allBoxElements, {
      x: 8,
      rotation: 3,
      filter: 'brightness(0.8)',
      duration: 0.1,
      ease: "power2.inOut"
    })
    .to(allBoxElements, {
      x: -6,
      rotation: -2,
      filter: 'brightness(1.1)',
      duration: 0.08,
      ease: "power2.inOut"
    })
    .to(allBoxElements, {
      x: 4,
      rotation: 1,
      filter: 'brightness(0.9)',
      duration: 0.08,
      ease: "power2.inOut"
    })
    .to(allBoxElements, {
      x: -2,
      rotation: -1,
      filter: 'brightness(1.05)',
      duration: 0.06,
      ease: "power2.inOut"
    })
    // PHASE 3: Final fade to disappointment
    .to(allBoxElements, {
      x: 0,
      rotation: 0,
      scale: 0.95,
      filter: 'brightness(0.7)',
      boxShadow: '0 0 5px rgba(239, 68, 68, 0.3)',
      duration: 0.3,
      ease: "power2.out"
    })
    .to(allBoxElements, {
      scale: 1,
      filter: 'brightness(1)',
      boxShadow: '',
      duration: 0.4,
      ease: "power2.out"
    });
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

    // Reset styles with persistence before starting
    resetBoxStylesWithPersistence();

    setIsAnimating(true);
    isPausedRef.current = false;

    // Create GSAP timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        isPausedRef.current = false;
        
        // Check if search was successful and trigger appropriate animation
        const finalStep = steps[steps.length - 1];
        if (finalStep && finalStep.found && finalStep.foundIndex !== undefined) {
          // Element found - trigger celebration
          startCelebrationAnimation(finalStep.foundIndex);
        } else {
          // Element not found - trigger "not found" animation
          startNotFoundAnimation();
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

      tl.call(() => {
        setCurrentStep(actualIndex);
      })
        .to({}, { duration: 0.8 / speed }); // Pause between steps

      // Reset scales but preserve faded opacity
      const allBoxes = containerRef.current?.querySelectorAll('[data-index] > div:last-child');
      if (allBoxes) {
        allBoxes.forEach((box, boxIndex) => {
          const shouldBeFaded = fadedElementsRef.current.has(boxIndex);
          tl.set(box, {
            scale: 1,
            opacity: shouldBeFaded ? 0.3 : 1
          }, "<");
        });
      }

      // Animate based on step type
      if (step.searchRange) {
        // Highlight search range
        const leftBox = containerRef.current?.querySelector(`[data-index="${step.leftIndex}"] > div:last-child`);
        const rightBox = containerRef.current?.querySelector(`[data-index="${step.rightIndex}"] > div:last-child`);
        const midBox = containerRef.current?.querySelector(`[data-index="${step.midIndex}"] > div:last-child`);

        if (leftBox && rightBox && midBox) {
          // Highlight the search range
          tl.to(leftBox, {
            scale: 1.1,
            duration: 0.3 / speed,
            ease: "back.out(1.7)"
          }, "<")
            .to(rightBox, {
              scale: 1.1,
              duration: 0.3 / speed,
              ease: "back.out(1.7)"
            }, "<")
            .to(midBox, {
              scale: 1.2,
              duration: 0.3 / speed,
              ease: "back.out(1.7)"
            }, "<");
        }
      }

      if (step.comparing && step.midIndex !== undefined) {
        // Animate comparison
        const midBox = containerRef.current?.querySelector(`[data-index="${step.midIndex}"] > div:last-child`);
        if (midBox) {
          tl.to(midBox, {
            scale: 1.3,
            duration: 0.4 / speed,
            ease: "back.out(2)"
          }, "<")
            .to(midBox, {
              scale: 1.1,
              duration: 0.3 / speed,
              ease: "power2.out"
            });
        }
      }

      if (step.found && step.foundIndex !== undefined) {
        // Success animation
        const foundBox = containerRef.current?.querySelector(`[data-index="${step.foundIndex}"] > div:last-child`);
        if (foundBox) {
          tl.to(foundBox, {
            scale: 1.4,
            duration: 0.5 / speed,
            ease: "back.out(2)"
          }, "<")
            .to(foundBox, {
              scale: 1.2,
              duration: 0.3 / speed,
              ease: "power2.out"
            });
        }
      }

      if (step.eliminateLeft && step.leftIndex !== undefined && step.midIndex !== undefined) {
        // Sequential fade out left half - exactly like your code example
        for (let i = step.leftIndex; i <= step.midIndex; i++) {
          const box = containerRef.current?.querySelector(`[data-index="${i}"] > div:last-child`);
          if (box) {
            tl.to(box, {
              opacity: 0.3,
              duration: 0.2 / speed,
            }, "<0.1"); // Small delay between each element for sequential effect

            // Add to faded elements set for persistence
            tl.call(() => {
              fadedElementsRef.current.add(i);
            }, null, "<");
          }
        }
      }

      if (step.eliminateRight && step.midIndex !== undefined && step.rightIndex !== undefined) {
        // Sequential fade out right half - exactly like your code example
        for (let i = step.midIndex; i <= step.rightIndex; i++) {
          const box = containerRef.current?.querySelector(`[data-index="${i}"] > div:last-child`);
          if (box) {
            tl.to(box, {
              opacity: 0.3,
              duration: 0.2 / speed,
            }, "<0.1"); // Small delay between each element for sequential effect

            // Add to faded elements set for persistence
            tl.call(() => {
              fadedElementsRef.current.add(i);
            }, null, "<");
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

    // Stop celebration if running
    if (celebrationTimelineRef.current) {
      celebrationTimelineRef.current.kill();
      setIsCelebrating(false);
    }

    setIsAnimating(false);
    isPausedRef.current = false;

    const newStep = Math.max(0, Math.min(step, steps.length - 1));
    setCurrentStep(newStep);

    // Update faded elements based on the target step
    fadedElementsRef.current.clear();
    for (let i = 0; i <= newStep; i++) {
      const stepData = steps[i];
      if (stepData && stepData.eliminateLeft && stepData.leftIndex !== undefined && stepData.midIndex !== undefined) {
        for (let j = stepData.leftIndex; j <= stepData.midIndex; j++) {
          fadedElementsRef.current.add(j);
        }
      }
      if (stepData && stepData.eliminateRight && stepData.midIndex !== undefined && stepData.rightIndex !== undefined) {
        for (let j = stepData.midIndex; j <= stepData.rightIndex; j++) {
          fadedElementsRef.current.add(j);
        }
      }
    }

    // Reset styles with updated persistence
    setTimeout(() => {
      resetBoxStylesWithPersistence();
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
              isActive={currentStepData.leftIndex === index || currentStepData.rightIndex === index}
              isComparing={currentStepData.midIndex === index && currentStepData.comparing}
              isFound={currentStepData.found && currentStepData.foundIndex === index}
              isPivot={currentStepData.midIndex === index && !currentStepData.comparing && !currentStepData.found}
            />
          </div>
        ))}
      </div>

      {/* Search Range Indicator */}
      {currentStepData.searchRange && (
        <div className="text-center text-gray-300 text-sm">
          <div className="flex justify-center gap-6">
            <span className="text-yellow-400">Left: {currentStepData.searchRange.left}</span>
            <span className="text-orange-400">Mid: {currentStepData.searchRange.mid}</span>
            <span className="text-red-400">Right: {currentStepData.searchRange.right}</span>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => goToStep(currentStep - 1)}
          disabled={currentStep === 0 || isAnimating || isCelebrating}
          className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600/80 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>

        <button
          onClick={() => goToStep(currentStep + 1)}
          disabled={currentStep >= steps.length - 1 || isAnimating || isCelebrating}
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
        {isCelebrating && (
          <>
            {steps[steps.length - 1]?.found ? (
              <p className="text-sm mt-1 text-green-400 font-semibold"> Element Found! </p>
            ) : (
              <p className="text-sm mt-1 text-red-400 font-semibold"> Element Not Found</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}