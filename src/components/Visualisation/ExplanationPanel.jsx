import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const algorithmData = {
  linear: {
    title: 'Linear Search',
    explanation: 'Linear search sequentially checks each element in the array until it finds the target element or reaches the end of the array.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    steps: [
      'Start from the first element',
      'Compare current element with target',
      'If match found, return index',
      'If not found, move to next element',
      'Repeat until found or end reached'
    ]
  },
  binary: {
    title: 'Binary Search',
    explanation: 'Binary search operates on sorted arrays by repeatedly dividing the search interval in half and comparing the target value to the middle element.',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    steps: [
      'Array must be sorted first',
      'Set left and right boundaries',
      'Find middle element',
      'Compare middle with target',
      'If equal, return index',
      'If target is smaller, search left half',
      'If target is larger, search right half',
      'Repeat until found or boundaries cross'
    ]
  },
  bubble: {
    title: 'Bubble Sort',
    explanation: 'Bubble sort compares each pair of neighbors and swaps them if they are in the wrong order, repeating this until the list is sorted.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    steps: [
      'Compare adjacent elements',
      'Swap if they are in wrong order',
      'Continue through the array',
      'Repeat until no swaps needed',
      'Largest elements "bubble" to the end'
    ]
  },
  selection: {
    title: 'Selection Sort',
    explanation: 'Selection sort divides the array into a sorted and an unsorted region. It repeatedly selects the minimum element from the unsorted region and moves it to the end of the sorted region.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    steps: [
      'Find minimum element in unsorted array',
      'Swap with first element',
      'Move boundary of sorted array',
      'Repeat for remaining elements'
    ]
  },
  insertion: {
    title: 'Insertion Sort',
    explanation: 'Insertion sort iterates through the array, inserting each element into its correct position relative to the elements before it.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    steps: [
      'Start with second element (first is considered sorted)',
      'Compare with elements in sorted portion',
      'Shift larger elements to the right',
      'Insert current element in correct position',
      'Repeat for all remaining elements'
    ]
  },
  quick: {
    title: 'Quick Sort',
    explanation: 'Quick sort is a divide-and-conquer algorithm that partitions the array around a pivot element and then recursively sorts the subarrays.',
    timeComplexity: 'O(n log n) average, O(n²) worst',
    spaceComplexity: 'O(log n)',
    steps: [
      'Choose a pivot element',
      'Partition the array so elements < pivot are left, > pivot are right',
      'Recursively apply quick sort to left and right subarrays',
      'Base case: subarray of size 0 or 1 is already sorted'
    ]
  },
  merge: {
    title: 'Merge Sort',
    explanation: 'Merge sort is a divide-and-conquer algorithm that divides the array into halves, recursively sorts them, and then merges the sorted halves.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    steps: [
      'Divide the array into two halves',
      'Recursively sort each half',
      'Merge the sorted halves back together',
      'Base case: subarray of size 0 or 1 is already sorted'
    ]
  },
  queue: {
    title: 'Queue',
    explanation: 'A queue is a linear data structure that follows the First In First Out (FIFO) principle. Elements are added from the rear and removed from the front.',
    timeComplexity: 'Enqueue: O(1), Dequeue: O(1)',
    spaceComplexity: 'O(n)',
    steps: [
      'Enqueue: Add element to the rear of the queue',
      'Dequeue: Remove element from the front of the queue',
      'Front points to the first element',
      'Rear points to the last element',
      'Queue is empty when front > rear or array is empty'
    ]
  }
};

function OperationHistoryContent({ operationHistory }) {
  return (
    <div className="mt-2 overflow-y-auto max-h-40 text-white text-sm">
      {operationHistory.length === 0 ? (
        <p className="text-gray-400">No operations yet</p>
      ) : (
        operationHistory.map(({ operation, value }, idx) => (
          <div key={idx} className="flex items-center gap-2 mb-1 last:mb-0">
            <span className={`${operation === 'enqueue' ? 'text-green-400' : 'text-red-400'}`}>
              {operation === 'enqueue' ? '↓' : '↑'}
            </span>
            <span className="capitalize">{operation}: {value}</span>
          </div>
        ))
      )}
    </div>
  );
}

function ExplanationPanelHeader({ title, isMinimized, toggleMinimized }) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
      <h2 className="text-white text-lg font-bold">{title}</h2>
      <button
        onClick={toggleMinimized}
        className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
        title={isMinimized ? "Maximize" : "Minimize"}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d={isMinimized
            ? "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
            : "M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"} />
        </svg>
      </button>
    </div>
  );
}

export default function ExplanationPanel({ algorithm, currentStepData, operationHistory }) {
  const [isMinimized, setIsMinimized] = useState(false);
  const cardRef = useRef(null);
  const data = algorithm ? algorithmData[algorithm.id] : null;

  useEffect(() => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    let angle = 135;
    let tween;

    const mouseEnter = () => {
      tween = gsap.to({}, {
        duration: 0.03,
        repeat: -1,
        onRepeat: () => {
          angle += 2;
          card.style.setProperty("--angle", `${angle % 360}deg`);
        },
      });
    };

    const mouseLeave = () => {
      if (tween) tween.kill();
      gsap.to({}, {
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => {
          angle = gsap.utils.interpolate(angle, 135, 0.1);
          card.style.setProperty("--angle", `${angle % 360}deg`);
        },
      });
    };

    card.addEventListener("mouseenter", mouseEnter);
    card.addEventListener("mouseleave", mouseLeave);

    return () => {
      if (tween) tween.kill();
      card.removeEventListener("mouseenter", mouseEnter);
      card.removeEventListener("mouseleave", mouseLeave);
    };
  }, []);

  if (!data) {
    return (
      <div
        ref={cardRef}
        className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
        style={{ minHeight: isMinimized ? '10vh' : '48vh' }}
      >
        <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
        <div className="relative z-10 h-full flex flex-col">
          <ExplanationPanelHeader title="Explanation" isMinimized={isMinimized} toggleMinimized={() => setIsMinimized(!isMinimized)} />
          {!isMinimized && (
            <div className="flex-1 p-6 flex items-center justify-center">
              <p className="text-gray-400 text-sm">Select an algorithm to see explanation</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ height: isMinimized ? '10vh' : '48vh' }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
      <div className="relative z-10 h-full flex flex-col">
        <ExplanationPanelHeader
          title={algorithm.id === 'queue' ? 'Queue Explanation' : 'Explanation'}
          isMinimized={isMinimized}
          toggleMinimized={() => setIsMinimized(!isMinimized)}
        />
        {!isMinimized && (
          <div className="scrollbar-hide flex-1 p-4 overflow-y-auto">
            <div className="space-y-3">
              <div>
                <h3 className="text-white font-semibold mb-1 text-sm">{data.title}</h3>
                <p className="text-gray-300 text-xs leading-relaxed">{data.explanation}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-2">
                  <p className="text-gray-400 text-xs">Time Complexity</p>
                  <p className="text-white font-mono text-xs">{data.timeComplexity}</p>
                </div>
                <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-2">
                  <p className="text-gray-400 text-xs">Space Complexity</p>
                  <p className="text-white font-mono text-xs">{data.spaceComplexity}</p>
                </div>
              </div>
              {currentStepData && (
                <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-3 space-y-2">
                  <h4 className="text-white font-semibold text-xs">Current State</h4>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-xs">Array:</span>
                      <span className="text-white font-mono text-xs">[{currentStepData.array.join(', ')}]</span>
                    </div>

                    {/* Show j value and value at j if present */}
                    {currentStepData.variables && currentStepData.variables.j !== undefined && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-xs">j (comparing index):</span>
                        <span className="text-white font-mono text-xs">{currentStepData.variables.j} {typeof currentStepData.variables.j === 'number' && Array.isArray(currentStepData.array) && currentStepData.variables.j >= 0 && currentStepData.variables.j < currentStepData.array.length ? `(value: ${currentStepData.array[currentStepData.variables.j]})` : ''}</span>
                      </div>
                    )}

                    {currentStepData.variables && Object.entries(currentStepData.variables).map(([key, value]) => (
                      key !== 'j' && (
                        <div key={key} className="flex justify-between items-center">
                          <span className="text-gray-400 text-xs">{key}:</span>
                          <span className="text-white font-mono text-xs">{value !== null ? value : 'null'}</span>
                        </div>
                      )
                    ))}

                    {currentStepData.comparison && (
                      <div className="space-y-1">
                        <span className="text-gray-400 text-xs">Comparison:</span>
                        <div className="bg-gray-600/50 backdrop-blur-sm rounded p-1">
                          <span className="text-yellow-400 font-mono text-xs">{currentStepData.comparison}</span>
                        </div>
                      </div>
                    )}

                    {currentStepData.description && (
                      <div className="space-y-1">
                        <span className="text-gray-400 text-xs">Current Step:</span>
                        <div className="bg-gray-600/50 backdrop-blur-sm rounded p-1">
                          <span className="text-blue-400 text-xs">{currentStepData.description}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Time & Space Complexity */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-2">
                <p className="text-gray-400 text-xs">Time Complexity</p>
                <p className="text-white font-mono text-xs">{data.timeComplexity}</p>
              </div>
              <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-2">
                <p className="text-gray-400 text-xs">Space Complexity</p>
                <p className="text-white font-mono text-xs">{data.spaceComplexity}</p>
              </div>
            </div>

            {/* Current State */}
            {currentStepData && (
              <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-3 space-y-2">
                <h4 className="text-white font-semibold text-xs">Current State</h4>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">{algorithm.id === 'queue' ? 'Queue:' : 'Array:'}</span>
                  <span className="text-white font-mono text-xs">
                    [{(currentStepData.array || []).map(item =>
                      typeof item === 'object' && item !== null && 'value' in item
                        ? item.value
                        : item
                    ).join(', ')}]
                  </span>
                </div>
              </div>
            )}

            {/* Operation History */}
            {algorithm.id === 'queue' && operationHistory && (
              <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-3 space-y-2">
                <h4 className="text-white font-semibold text-xs">Operation History</h4>
                <OperationHistoryContent operationHistory={operationHistory} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
