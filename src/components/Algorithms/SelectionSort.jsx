import React,{ useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Basic ArrayBox component definition, as it was a missing dependency.
// This component is responsible for rendering individual array elements
// and applying visual styles based on their state during the sorting process.
function ArrayBox({ value, index, isActive, isComparing, isSwapping, isMinIndex, isFoundNewMin, isSorted }) {
  let bgColor = 'bg-[#212237] '; // Default background color
  let textColor = 'text-white'; // Default text color

  // Determine background color based on the state props
  if (isSorted) {
    bgColor = 'bg-green-500 text-white border-green-400'; // Green for sorted elements
  } else if (isSwapping) {
    bgColor = 'bg-purple-500 text-white border-purple-400'; // Orange during a swap
  } else if (isFoundNewMin) {
    bgColor = 'bg-blue-500 text-white border-blue-300'; // Yellow for newly found minimum
  } else if (isMinIndex) {
    bgColor = 'bg-purple-500 text-white border-pink-300'; // Blue for the current minimum element
  } else if (isComparing) {
    bgColor = 'bg-yellow-500 text-black border-yellow-400'; // Red for elements being compared
  } else if (isActive) {
    bgColor = 'bg-red-500 text-white border-red-400'; // Purple for the active element (outer loop index)
  }

  return (
    <div className='flex flex-col items-center w-20 font-[Poppins]'>
      <div className="mb-2 text-white font-semibold text-sm">
        i={index}
      </div>

      <div
        id={`i-${index}`}
        className={`w-[72px] h-[72px] rounded-[20%] flex items-center justify-center font-bold text-2xl border transition-all duration-300 ${bgColor} ${textColor} border-[#746EE533]`}
      >
        {value}
      </div>
    </div>
  );
}

export default function SelectionSort({ array, isPlaying, onStepChange, onComplete, speed = 1, onTimelineStateChange = () => {}, onManualStep = () => {} }) {
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  const isPausedRef = useRef(false);

  // Effect to generate sorting steps whenever the input array changes
  useEffect(() => {
    generateSteps();
  }, [array]);

  // Effect to notify parent component about step changes
  useEffect(() => {
    if (onStepChange) {
      onStepChange(steps[currentStep] || null);
    }
  }, [currentStep, steps, onStepChange]);

  // Effect to control animation playback (play/pause/resume)
  useEffect(() => {
    if (isPlaying && !isAnimating && steps.length > 0) {
      if (isPausedRef.current) {
        // If paused, resume the existing animation
        resumeAnimation();
      } else {
        // If not paused, start a new animation from the current step
        startGSAPAnimation();
      }
    } else if (!isPlaying && timelineRef.current) {
      // If not playing and a timeline exists, pause the animation
      pauseAnimation();
    }
  }, [isPlaying, steps, isAnimating]);

  // Effect to reset all box scales when steps or currentStep change,
  // ensuring elements are in their default visual state before new animations.
  useEffect(() => {
    resetAllBoxScales();
  }, [steps, currentStep]);

  // Live update GSAP timeline speed when speed prop changes
  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.timeScale(speed);
    }
  }, [speed]);

  /**
   * Resets the scale and position (x-translation) of all array boxes
   * to their default state. This is crucial before starting new animations
   * or when navigating between steps manually.
   */
  const resetAllBoxScales = () => {
    if (!containerRef.current) return;
    // Selects the actual visual box element within each data-index container
    const allBoxes = containerRef.current.querySelectorAll('[data-index] > div:last-child');
    gsap.set(allBoxes, { scale: 1, x: 0 });
  };

  /**
   * Generates all the steps for the Selection Sort algorithm.
   * Each step includes the array's state, description, variables,
   * and specific indices for highlighting (active, comparing, min, swapped).
   */
  const generateSteps = () => {
    const steps = [];
    const workingArray = [...array];
    const n = workingArray.length;

    // Reset component state when generating new steps
    setCurrentStep(0);
    setIsAnimating(false);
    isPausedRef.current = false;

    // Kill any active GSAP timeline to prevent conflicts with new steps
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }

    // Initial step: Starting the sort
    steps.push({
      array: [...workingArray],
      description: 'Starting Selection Sort',
      variables: { i: 0, j: 0, minIndex: 0, n },
      comparison: null
    });

    // Outer loop: Iterate through the array to place elements in sorted position
    for (let i = 0; i < n - 1; i++) {
      let minIndex = i;

      // Step: Announce finding minimum for the current pass
      steps.push({
        array: [...workingArray],
        activeIndex: i, // The element currently being placed
        minIndex: minIndex, // Current minimum found so far
        description: `Finding minimum element from position ${i} onwards`,
        variables: { i, j: i + 1, minIndex, n },
        comparison: `Current minimum: ${workingArray[minIndex]} at index ${minIndex}`
      });

      // Inner loop: Find the minimum element in the unsorted part
      for (let j = i + 1; j < n; j++) {
        // Step: Comparing current element with the current minimum
        steps.push({
          array: [...workingArray],
          activeIndex: i,
          comparingIndex: j, // Element being compared
          minIndex: minIndex,
          description: `Comparing element at position ${j} with current minimum`,
          variables: { i, j, minIndex, n },
          comparison: `${workingArray[j]} < ${workingArray[minIndex]} ?`
        });

        if (workingArray[j] < workingArray[minIndex]) {
          minIndex = j; // Update minIndex if a smaller element is found
          // Step: New minimum found
          steps.push({
            array: [...workingArray],
            activeIndex: i,
            comparingIndex: j,
            minIndex: minIndex, // New minimum index
            foundNewMin: true, // Flag for visual highlighting
            description: `Found new minimum: ${workingArray[j]} at position ${j}`,
            variables: { i, j, minIndex, n },
            comparison: `New minimum found: ${workingArray[minIndex]}`
          });
        }
      }

      // After inner loop, if a new minimum was found and it's not the current active element
      if (minIndex !== i) {
        // Perform the swap
        [workingArray[i], workingArray[minIndex]] = [workingArray[minIndex], workingArray[i]];
        // Step: Elements swapped
        steps.push({
          array: [...workingArray],
          activeIndex: i,
          minIndex: minIndex, // The element that was swapped with activeIndex
          swapped: true, // Flag for visual swapping animation
          description: `Swapped ${workingArray[i]} and ${workingArray[minIndex]}`,
          variables: { i, j: n, minIndex, n },
          comparison: `Swapped positions ${i} and ${minIndex}`
        });
      } else {
        // Step: No swap needed
        steps.push({
          array: [...workingArray],
          activeIndex: i,
          minIndex: minIndex,
          noSwapNeeded: true, // Flag for visual feedback
          description: `No swap needed - element ${workingArray[i]} is already in correct position`,
          variables: { i, j: n, minIndex, n },
          comparison: `Element already in correct position`
        });
      }
    }

    // Final step: Sort complete
    steps.push({
      array: [...workingArray],
      description: 'Selection Sort Complete!',
      variables: { i: n - 1, j: n, minIndex: n - 1, n },
      comparison: 'Array is now sorted'
    });

    setSteps(steps);
  };

  /**
   * Pauses the current GSAP animation timeline.
   * This function is called when the user clicks the pause button
   * or when the isPlaying state changes to false.
   */
  const pauseAnimation = () => {
    if (timelineRef.current) {
      timelineRef.current.pause();
      isPausedRef.current = true;
      setIsAnimating(false);
    }
  };

  /**
   * Resumes a paused GSAP animation timeline.
   * This function is called when the user clicks the play button
   * and the animation was previously paused.
   */
  const resumeAnimation = () => {
    if (timelineRef.current && isPausedRef.current) {
      timelineRef.current.resume();
      isPausedRef.current = false;
      setIsAnimating(true);
    }
  };

  /**
   * Creates and starts a GSAP timeline animation for the selection sort steps.
   * This function handles the visual animation of each step, including
   * highlighting elements, scaling animations, and step transitions.
   */
  const startGSAPAnimation = () => {
    if (!containerRef.current || steps.length === 0) return;

    // Kill any existing timeline to prevent conflicts
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // Reset all scales and positions before starting
    resetAllBoxScales();

    setIsAnimating(true);
    isPausedRef.current = false;

    onTimelineStateChange(true);

    // Create GSAP timeline with completion callback
    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        isPausedRef.current = false;
        onTimelineStateChange(false);
        
        // Final celebration animation: scale up all boxes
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

    // Start from current step
    const startStep = currentStep;

    // Animate through each step starting from current step
    steps.slice(startStep).forEach((step, index) => {
      const actualIndex = startStep + index;

      tl.call(() => {
        setCurrentStep(actualIndex);
      })
      .to({}, { duration: 0.3 });

      if (step.activeIndex !== undefined) {
        const activeBox = containerRef.current?.querySelector(`[data-index="${step.activeIndex}"] > div:last-child`);
        const comparingBox = step.comparingIndex !== undefined ? containerRef.current?.querySelector(`[data-index="${step.comparingIndex}"] > div:last-child`) : null;
        const minBox = step.minIndex !== undefined ? containerRef.current?.querySelector(`[data-index="${step.minIndex}"] > div:last-child`) : null;

        if (activeBox) {
          tl.set(activeBox, { scale: 1 }, "<");

          if (step.swapped) {
            // Swap animation
            if (minBox) {
              tl.to(activeBox, {
                scale: 1.2,
                duration: 0.2,
                ease: "back.out(2)"
              }, "<")
              .to(minBox, {
                scale: 1.2,
                duration: 0.2,
                ease: "back.out(2)"
              }, "<")
              .to(activeBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              })
              .to(minBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              });
            }
          } else if (step.foundNewMin) {
            // New minimum found animation
            if (comparingBox) {
              tl.to(comparingBox, {
                scale: 1.3,
                duration: 0.2,
                ease: "back.out(2)"
              }, "<")
              .to(comparingBox, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
              });
            }
          } else if (step.comparingIndex !== undefined) {
            // Comparison animation
            if (comparingBox) {
              tl.to(activeBox, {
                scale: 1.1,
                duration: 0.2,
                ease: "power2.out"
              }, "<")
              .to(comparingBox, {
                scale: 1.1,
                duration: 0.2,
                ease: "power2.out"
              }, "<")
              .to(activeBox, {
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
            // General active element animation
            tl.to(activeBox, {
              scale: 1.1,
              duration: 0.2,
              ease: "power2.out"
            }, "<")
            .to(activeBox, {
              scale: 1,
              duration: 0.2,
              ease: "power2.out"
            });
          }
        }
      }
    });
  };

  /**
   * Allows manual navigation to a specific step in the animation.
   * This function is called when the user clicks the previous/next step buttons.
   * It kills the current timeline and sets the current step to the specified value.
   */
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
              isActive={currentStepData.activeIndex === index}
              isComparing={currentStepData.comparingIndex === index}
              isSwapping={currentStepData.swapped && (currentStepData.activeIndex === index || currentStepData.minIndex === index)}
              isMinIndex={currentStepData.minIndex === index}
              isFoundNewMin={currentStepData.foundNewMin && currentStepData.comparingIndex === index}
              isSorted={currentStepData.activeIndex !== undefined && index < currentStepData.activeIndex}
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