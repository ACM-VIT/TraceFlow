import React, { useState, useRef } from 'react';
import VisualizationArea from './VisualizationArea';
import ExplanationPanel from './ExplanationPanel';
import PseudoCodePanel from './PseudoCodePanel';
import { gsap } from 'gsap';

export default function Queue({ isPlaying, onStepChange, onComplete }) {
  const [array, setArray] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const idCounter = useRef(0);
  const lastEnqueuedId = useRef(null);

  const handleEnqueue = () => {
    const raw = inputValue.trim();
    const num = Number(raw);
    const invalidSet = new Set();
    const errors = [];

    if (raw === '') return;
    if (isNaN(num)) invalidSet.add(raw);
    else {
      if (!Number.isInteger(num)) invalidSet.add(raw);
      if (num < -99 || num > 999) invalidSet.add(raw);
    }

    if ([...invalidSet].some(v => !Number.isInteger(Number(v)))) {
      errors.push('Enter only integers!');
    }
    if ([...invalidSet].some(v => {
      const n = Number(v);
      return Number.isInteger(n) && (n < -99 || n > 999);
    })) {
      errors.push('Enter numbers between -99 and 999!');
    }

    if (errors.length > 0) {
      alert(errors.join('\n'));
      return;
    }

    const newItem = { id: idCounter.current++, value: num };
    lastEnqueuedId.current = newItem.id;
    const newArray = [...array, newItem];
    const newStep = {
      array: newArray,
      description: `Enqueued ${num} into the queue.`,
      variables: { rear: newArray.length - 1 },
    };

    // Update state so element is rendered
    setArray(newArray);
    setSteps([newStep]);
    setCurrentStep(0);
    setInputValue('');

    // Animate the newly added box after a tiny delay to ensure DOM update
    setTimeout(() => {
      const box = document.querySelector(`[data-id="${newItem.id}"] > div:last-child`);
      if (box) {
        gsap.fromTo(
          box,
          { x: 800, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }
        );
      }
    }, 50);
  };

  const handleDequeue = () => {
    if (array.length === 0) return;

    const removed = array[0].value;
    const removedId = array[0].id;

    const box = document.querySelector(`[data-id="${removedId}"] > div:last-child`);

    if (box) {
      gsap.to(box, {
        y: 80,
        opacity: 0,
        duration: 1.5,
        ease: 'power2.inOut',
        onComplete: () => {
          const newArray = array.slice(1);
          const newStep = {
            array: newArray,
            description: `Dequeued ${removed} from the front of the queue.`,
            variables: { front: 0 },
          };

          setArray(newArray);
          setSteps([newStep]);
          setCurrentStep(0);
        },
      });
    } else {
      // fallback if no element found
      const newArray = array.slice(1);
      const newStep = {
        array: newArray,
        description: `Dequeued ${removed} from the front of the queue.`,
        variables: { front: 0 },
      };

      setArray(newArray);
      setSteps([newStep]);
      setCurrentStep(0);
    }
  };

  const currentStepData = steps[currentStep] || { array, description: '' };
  const frontIndex = currentStepData.array.length > 0 ? 0 : null;
  const rearIndex = currentStepData.array.length > 0 ? currentStepData.array.length - 1 : null;

  return (
    <div className="min-h-screen p-2 sm:p-4 overflow-x-hidden w-full min-w-0 max-w-full">
      <div className="mx-auto space-y-10 transition-all duration-300 w-full max-w-full sm:max-w-7xl">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-white text-[64px] font-bold mb-8">Queue</h2>
        </div>

        {/* Input & Buttons */}
        <div className="flex justify-center gap-2 mb-10">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter value"
            className="px-4 py-2 rounded-xl bg-gray-800 text-white placeholder-gray-400 w-32 border border-gray-600 focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <button
            onClick={handleEnqueue}
            className="text-base font-bold py-3 px-6 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-l-2xl hover:scale-105 transition"
          >
            Enqueue
          </button>
          <button
            onClick={handleDequeue}
            className="text-base font-bold py-3 px-6 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-r-2xl hover:scale-105 transition"
          >
            Dequeue
          </button>
        </div>

        {/* Visualization and Panels */}
        <div className="grid grid-cols-1 xl:grid-cols-10 py-4 gap-6">
          <div className="xl:col-span-7">
            <div className="w-full h-full flex justify-center items-center">
              <VisualizationArea
                array={currentStepData.array}
                frontIndex={frontIndex}
                rearIndex={rearIndex}
                lastEnqueuedId={lastEnqueuedId.current}
                algorithm={{ id: 'queue', name: 'Queue' }}
              />
            </div>
          </div>
          <div className="xl:col-span-3 space-y-6">
            <ExplanationPanel
              algorithm={{ id: 'queue', name: 'Queue' }}
              currentStepData={currentStepData}
            />
            <PseudoCodePanel
              algorithm={{ id: 'queue', name: 'Queue' }}
              currentStep={currentStepData}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
