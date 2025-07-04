import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/ArrayBox';

export default function BinarySearch({ array, searchValue, isPlaying, onStepChange, onComplete, speed = 1, onTimelineStateChange = () => {}, onManualStep = () => {} }) {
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

  // Live update GSAP timeline speed when speed prop changes
  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.timeScale(speed);
    }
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
      scale: 1.2,
      rotation: 5,
      boxShadow: '0 0 25px rgba(34, 197, 94, 0.9)',
      filter: 'brightness(2)',
      duration: 0.1,
      ease: "power2.out"
    })
    // Quick sparkle flashes while wiggling
    .to(arrayBoxElement, {
      rotation: -8,
      filter: 'brightness(0.7)',
      duration: 0.1,
      ease: "power2.inOut"
    })
    .to(arrayBoxElement, {
      rotation: 10,
      filter: 'brightness(2.5)',
      boxShadow: '0 0 35px rgba(34, 197, 94, 1)',
      duration: 0.1,
      ease: "power2.inOut"
    })
    .to(arrayBoxElement, {
      rotation: -12,
      filter: 'brightness(0.8)',
      duration: 0.1,
      ease: "power2.inOut"
    })
    .to(arrayBoxElement, {
      rotation: 15,
      filter: 'brightness(2.2)',
      boxShadow: '0 0 40px rgba(34, 197, 94, 0.8)',
      duration: 0.1,
      ease: "power2.inOut"
    })
    // Main wiggle dance sequence - ENHANCED HAPPY DANCE VERSION
    .to(arrayBoxElement, {
      rotation: -15,
      x: -12,  // Much bigger horizontal movement
      scale: 1.2,
      filter: 'brightness(1.8)',
      duration: 0.15,  // Slightly faster for more bounce
      ease: "bounce.out"  // Bouncy easing
    })
    .to(arrayBoxElement, {
      rotation: 18,
      x: 15,   // Bigger swing to the right
      filter: 'brightness(2.5)',
      boxShadow: '0 0 30px rgba(34, 197, 94, 1)',
      duration: 0.15,
      ease: "bounce.out"
    })
    .to(arrayBoxElement, {
      rotation: -22,
      x: -18,  // Even bigger left movement
      filter: 'brightness(1.5)',
      duration: 0.12,
      ease: "bounce.out"
    })
    .to(arrayBoxElement, {
      rotation: 25,
      x: 20,   // Big right swing
      filter: 'brightness(2.8)',
      boxShadow: '0 0 45px rgba(34, 197, 94, 0.9)',
      duration: 0.12,
      ease: "bounce.out"
    })
    .to(arrayBoxElement, {
      rotation: -20,
      x: -15,  // Strong left bounce
      filter: 'brightness(1.3)',
      duration: 0.1,
      ease: "bounce.out"
    })
    .to(arrayBoxElement, {
      rotation: 15,
      x: 12,   // Right bounce
      filter: 'brightness(2.2)',
      boxShadow: '0 0 35px rgba(34, 197, 94, 1)',
      duration: 0.1,
      ease: "bounce.out"
    })
    .to(arrayBoxElement, {
      rotation: -12,
      x: -10,  // Left bounce
      filter: 'brightness(1.7)',
      duration: 0.1,
      ease: "bounce.out"
    })
    .to(arrayBoxElement, {
      rotation: 8,
      x: 8,    // Final right bounce
      filter: 'brightness(2.5)',
      boxShadow: '0 0 40px rgba(34, 197, 94, 0.8)',
      duration: 0.1,
      ease: "bounce.out"
    })
    .to(arrayBoxElement, {
      rotation: -5,
      x: -6,   // Small left settle
      filter: 'brightness(1.9)',
      duration: 0.08,
      ease: "bounce.out"
    })
    .to(arrayBoxElement, {
      rotation: 3,
      x: 4,    // Final tiny right wiggle
      filter: 'brightness(2.3)',
      boxShadow: '0 0 35px rgba(34, 197, 94, 0.9)',
      duration: 0.08,
      ease: "bounce.out"
    })
    // Final sparkle burst and settle
    .to(arrayBoxElement, {
      rotation: 0,
      x: 0,
      scale: 1.3,
      filter: 'brightness(0.2)',
      boxShadow: '0 0 50px rgba(34, 197, 94, 1)',
      duration: 0.3,
      ease: "back.out(1.7)"
    })
    .to(arrayBoxElement, {
      filter: 'brightness(1.2)',
      boxShadow: '0 0 20px rgba(34, 197, 94, 0.7)',
      duration: 0.2,
      ease: "power2.inOut"
    })
    .to(arrayBoxElement, {
      filter: 'brightness(2)',
      boxShadow: '0 0 30px rgba(34, 197, 94, 0.9)',
      duration: 0.1,
      ease: "power2.inOut"
    })
    .to(arrayBoxElement, {
      scale: 1,
      filter: 'brightness(1.1)',
      boxShadow: '0 0 15px rgba(34, 197, 94, 0.6)',
      duration: 0.4,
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

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    resetBoxStylesWithPersistence();

    setIsAnimating(true);
    isPausedRef.current = false;

    onTimelineStateChange(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        isPausedRef.current = false;
        onTimelineStateChange(false);
        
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
    const startStep = currentStep;

    steps.slice(startStep).forEach((step, index) => {
      const actualIndex = startStep + index;

      tl.call(() => {
        setCurrentStep(actualIndex);
      })
      .to({}, { duration: 0.8 });

      if (step.midIndex !== undefined) {
        const midBox = containerRef.current?.querySelector(`[data-index="${step.midIndex}"] > div:last-child`);

        if (midBox) {
          tl.set(midBox, { scale: 1 }, "<");

          if (step.found) {
            tl.to(midBox, {
              scale: 1.3,
              duration: 0.4,
              ease: "back.out(2)"
            }, "<")
            .to(midBox, {
              scale: 1.1,
              duration: 0.3,
              ease: "power2.out"
            });
          } else if (step.comparing) {
            tl.to(midBox, {
              scale: 1.15,
              duration: 0.3,
              ease: "power2.out"
            }, "<")
            .to(midBox, {
              scale: 1,
              duration: 0.3,
              ease: "power2.out"
            });
          } else {
            tl.to(midBox, {
              scale: 1.1,
              duration: 0.3,
              ease: "power2.out"
            }, "<")
            .to(midBox, {
              scale: 1,
              duration: 0.3,
              ease: "power2.out"
            });
          }
        }
      }

      // Handle elimination animations
      if (step.eliminateLeft || step.eliminateRight) {
        const searchRange = step.searchRange;
        if (searchRange) {
          const { left, right, mid } = searchRange;
          
          // Fade out eliminated elements
          for (let i = 0; i < array.length; i++) {
            if (step.eliminateLeft && i <= mid) {
              fadedElementsRef.current.add(i);
            } else if (step.eliminateRight && i >= mid) {
              fadedElementsRef.current.add(i);
            }
          }

          // Animate the fading
          const elementsToFade = [];
          for (let i = 0; i < array.length; i++) {
            if (fadedElementsRef.current.has(i)) {
              const element = containerRef.current?.querySelector(`[data-index="${i}"] > div:last-child`);
              if (element) {
                elementsToFade.push(element);
              }
            }
          }

          if (elementsToFade.length > 0) {
            tl.to(elementsToFade, {
              opacity: 0.3,
              duration: 0.3,
              ease: "power2.out"
            }, "<");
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

    // Stop celebration if running
    if (celebrationTimelineRef.current) {
      celebrationTimelineRef.current.kill();
      setIsCelebrating(false);
    }

    setIsAnimating(false);
    isPausedRef.current = false;

    const newStep = Math.max(0, Math.min(step, steps.length - 1));
    setCurrentStep(newStep);

    onManualStep();

    setTimeout(() => {
      resetBoxStylesWithPersistence();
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
              isActive={currentStepData.midIndex === index && !currentStepData.found}
              isFound={currentStepData.found && currentStepData.foundIndex === index}
              isLeftBoundary={currentStepData.leftIndex === index}
              isRightBoundary={currentStepData.rightIndex === index}
              isEliminated={fadedElementsRef.current.has(index)}
            />
          </div>
        ))}
      </div>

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