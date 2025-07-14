import React, { useState, useRef } from 'react';
import VisualizationArea from './VisualizationArea';
import ExplanationPanel from './ExplanationPanel';
import PseudoCodePanel from './PseudoCodePanel';

export default function Queue({ isPlaying, onStepChange, onComplete }) {
  const [array, setArray] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [operationHistory, setOperationHistory] = useState([]);
  const [capacity, setCapacity] = useState('');
  const [appliedCapacity, setAppliedCapacity] = useState(null);
  const [error, setError] = useState('');
  const [capacityError, setCapacityError] = useState(false);
  const [dequeueError, setDequeueError] = useState('');
  const [invalidValues, setInvalidValues] = useState(new Set());
  const [animationFlags, setAnimationFlags] = useState({});

  const idCounter = useRef(0);
  const lastEnqueuedId = useRef(null);

  const addToHistory = (operation, value) => {
    const timestamp = new Date().toLocaleTimeString();
    setOperationHistory(prev => {
      const newHistory = [{ operation, value, timestamp }, ...prev];
      if (newHistory.length > 10) newHistory.pop();
      return newHistory;
    });
  };

  const handleSetCapacity = () => {
    const cap = Number(capacity);

    if (array.length > 0 && appliedCapacity !== null && cap < appliedCapacity) {
      setError("You can't reduce the queue capacity when elements are enqueued.");
      return;
    }

    if (capacity === '' || isNaN(cap) || cap < 1) {
      setError('Please enter a valid queue capacity.');
      setCapacityError(true);
      return;
    }

    setAppliedCapacity(cap);
    setError('');
    setCapacityError(false);
  };

  const handleEnqueue = () => {
    setError('');
    setDequeueError('');
    setInvalidValues(new Set());

    const raw = inputValue.trim();
    const num = Number(raw);
    const invalidSet = new Set();
    const errors = [];

    if (appliedCapacity === null) {
      setError("You must set the queue capacity before enqueuing elements.");
      return;
    }

    if (array.length >= appliedCapacity) {
      setError("You can't enqueue an element when you have reached the limit.");
      return;
    }

    if (raw === '') return;

    if (isNaN(num)) {
      invalidSet.add(raw);
    } else {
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
      setError(errors.join('\n'));
      setInvalidValues(invalidSet);
      return;
    }

    const newItem = { id: idCounter.current++, value: num };
    lastEnqueuedId.current = newItem.id;
    const newArray = [...array, newItem];

    setAnimationFlags(prev => ({
      ...prev,
      [newItem.id]: 'enqueue',
    }));

    const newStep = {
      array: newArray,
      description: `Enqueued ${num} into the queue.`,
      variables: { rear: newArray.length - 1 },
    };

    setArray(newArray);
    setSteps([newStep]);
    setCurrentStep(0);
    setInputValue('');
    addToHistory('enqueue', num);
  };

  const handleDequeue = () => {
    setDequeueError('');
    setError('');

    if (array.length === 0) {
      setDequeueError("You can't dequeue an element when the queue is empty");
      return;
    }

    const removedId = array[0].id;
    const removedValue = array[0].value;

    setAnimationFlags(prev => ({
      ...prev,
      [removedId]: 'dequeue',
    }));

    setTimeout(() => {
      const newArray = array.slice(1);
      const newStep = {
        array: newArray,
        description: `Dequeued ${removedValue} from the front of the queue.`,
        variables: { front: 0 },
      };

      setArray(newArray);
      setSteps([newStep]);
      setCurrentStep(0);
      addToHistory('dequeue', removedValue);

      setAnimationFlags(prev => {
        const updated = { ...prev };
        delete updated[removedId];
        return updated;
      });
    }, 500);
  };

  const currentStepData = steps[currentStep] || { array, description: '' };
  const length = currentStepData.array.length;

  let frontIndex = null;
  let rearIndex = null;

  if (length === 1) {
    frontIndex = 0;
    rearIndex = 0;
  } else if (length > 1) {
    frontIndex = 0;
    rearIndex = length - 1;
  }

  return (
    <div className="min-h-screen p-2 sm:p-4 overflow-x-hidden w-full min-w-0 max-w-full">
      <div className="mx-auto space-y-10 transition-all duration-300 w-full max-w-full sm:max-w-7xl">
        <div className="text-center">
          <h2 className="text-white text-[64px] font-bold mb-8">Queue</h2>
        </div>

        <div className="flex flex-col items-center gap-3 mb-10">
          {/* Capacity Input + Set Button */}
          <div className="flex gap-3 items-center flex-wrap justify-center">
            <input
              type="number"
              value={capacity}
              min={1}
              max={100}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="Capacity"
              className={`px-4 py-2 rounded-xl bg-gray-800 text-white placeholder-gray-400 w-28 border ${
                capacityError ? 'border-red-400' : 'border-gray-600'
              } focus:ring-2 focus:ring-purple-500 outline-none`}
            />

            <button
              onClick={handleSetCapacity}
              className="text-base font-bold py-3 px-6 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl hover:scale-105 transition"
            >
              Set Capacity
            </button>
          </div>

          {/* Input and Actions */}
          <div className="flex flex-wrap justify-center gap-3 items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter value"
              className={`px-4 py-2 rounded-xl bg-gray-800 text-white placeholder-gray-400 w-32 border ${
                error && !capacityError ? 'border-red-400' : 'border-gray-600'
              } focus:ring-2 focus:ring-purple-500 outline-none`}
            />

            <button
              onClick={handleEnqueue}
              className="text-base font-bold py-3 px-6 rounded-l-2xl bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white hover:scale-105 transition"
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

          {/* Error Alerts */}
          {error && (
            <div className="flex justify-center mt-2">
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm max-w-md text-center space-y-1">
                {error.includes("reached the limit") ? (
                  <>
                    <div className="font-bold text-red-300">Overflow</div>
                    <div>{error}</div>
                  </>
                ) : (
                  <div>{error}</div>
                )}
              </div>
            </div>
          )}

          {dequeueError && (
            <div className="flex justify-center mt-2">
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm max-w-md text-center space-y-1">
                {dequeueError.includes("queue is empty") ? (
                  <>
                    <div className="font-bold text-red-300">Underflow</div>
                    <div>{dequeueError}</div>
                  </>
                ) : (
                  <div>{dequeueError}</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-9 py-4 gap-6 min-h-[500px]">
          <div className="xl:col-span-6 flex justify-center items-center h-full">
            <VisualizationArea
              array={currentStepData.array}
              frontIndex={frontIndex}
              rearIndex={rearIndex}
              lastEnqueuedId={lastEnqueuedId.current}
              animationFlags={animationFlags}
              algorithm={{ id: 'queue', name: 'Queue' }}
            />
          </div>

          <div className="xl:col-span-3 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 flex flex-col min-h-[vh] space-y-6">
            <ExplanationPanel
              algorithm={{ id: 'queue', name: 'Queue' }}
              currentStepData={currentStepData}
              operationHistory={operationHistory}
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
