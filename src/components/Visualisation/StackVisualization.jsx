import React, { useState, useRef } from 'react';
import VisualizationArea from './VisualizationArea';
import ExplanationPanel from './ExplanationPanel';
import PseudoCodePanel from './PseudoCodePanel';

export default function Stack({ isPlaying, onStepChange, onComplete }) {
  const [array, setArray] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [operationHistory, setOperationHistory] = useState([]);
  const [capacity, setCapacity] = useState('');
  const [appliedCapacity, setAppliedCapacity] = useState(null);
  const [error, setError] = useState('');
  const [capacityError, setCapacityError] = useState(false);
  const [popError, setPopError] = useState('');
  const [invalidValues, setInvalidValues] = useState(new Set());
  const [animationFlags, setAnimationFlags] = useState({});
  const [removingId, setRemovingId] = useState(null);


  const idCounter = useRef(0);
  const lastPushedId = useRef(null);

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
      setError("You can't reduce the stack capacity when elements are pushed.");
      return;
    }

    if (capacity === '' || isNaN(cap) || cap < 1) {
      setError('Please enter a valid stack capacity.');
      setCapacityError(true);
      return;
    }

    setAppliedCapacity(cap);
    setError('');
    setCapacityError(false);
  };

  const handlePush = () => {
    setError('');
    setPopError('');
    setInvalidValues(new Set());

    const raw = inputValue.trim();
    const num = Number(raw);
    const invalidSet = new Set();
    const errors = [];

    if (appliedCapacity === null) {
      setError("You must set the stack capacity before pushing elements.");
      return;
    }

    if (array.length >= appliedCapacity) {
      setError("You can't push an element when you have reached the limit.");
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
    lastPushedId.current = newItem.id;
    const newArray = [...array, newItem];

    setAnimationFlags(prev => ({
      ...prev,
      [newItem.id]: 'push',
    }));

    const newStep = {
      array: newArray,
      description: `Pushed ${num} onto the stack.`,
      variables: { top: newArray.length - 1 },
    };

    setArray(newArray);
    setSteps([newStep]);
    setCurrentStep(0);
    setInputValue('');
    addToHistory('push', num);
  };

  const handlePop = () => {
    setPopError('');
    setError('');

    if (array.length === 0) {
      setPopError("You can't pop an element when the stack is empty");
      return;
    }

    const removedItem = array[array.length - 1];
    const removedId = removedItem.id;
    const removedValue = removedItem.value;

    setRemovingId(removedId);

    setAnimationFlags(prev => ({
      ...prev,
      [removedId]: 'pop',
    }));

    setTimeout(() => {
      const newArray = array.slice(0, -1);
      const newStep = {
        array: newArray,
        description: `Popped ${removedValue} from the top of the stack.`,
        variables: { top: newArray.length - 1 },
      };

      setArray(newArray);
      setSteps([newStep]);
      setCurrentStep(0);
      addToHistory('pop', removedValue);

      setAnimationFlags(prev => {
        const updated = { ...prev };
        delete updated[removedId];
        return updated;
      });
    }, 500);
  };

  const currentStepData = steps[currentStep] || { array, description: '' };
  const length = currentStepData.array.length;
  const topIndex = length > 0 ? length - 1 : null;

  return (
    <div className="min-h-screen p-2 sm:p-4 overflow-x-hidden w-full min-w-0 max-w-full">
      <div className="mx-auto space-y-4 transition-all duration-300 w-full max-w-full sm:max-w-7xl sm:w-auto sm:min-w-[0]">
        <div className="text-center">
          <h2 className="text-white text-[64px] font-bold mb-8">Stack</h2>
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

          {/* Input and Buttons */}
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
              onClick={handlePush}
              className="text-base font-bold py-3 px-6 rounded-l-2xl bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white hover:scale-105 transition"
            >
              Push
            </button>

            <button
              onClick={handlePop}
              className="text-base font-bold py-3 px-6 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-r-2xl hover:scale-105 transition"
            >
              Pop
            </button>
          </div>

          {/* Error Messages */}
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

          {popError && (
            <div className="flex justify-center mt-2">
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm max-w-md text-center space-y-1">
                {popError.includes("stack is empty") ? (
                  <>
                    <div className="font-bold text-red-300">Underflow</div>
                    <div>{popError}</div>
                  </>
                ) : (
                  <div>{popError}</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-9 py-4 gap-6 min-h-[500px]">
          <div className="xl:col-span-6 flex justify-center items-center h-full">
            <VisualizationArea
              array={currentStepData.array}
              topIndex={topIndex}
              lastPushedId={lastPushedId.current}
              animationFlags={animationFlags}
              removingId={removingId}
              algorithm={{ id: 'stack', name: 'Stack' }}
          />
          </div>

          <div className="xl:col-span-3 space-y-5">
            <ExplanationPanel
              algorithm={{ id: 'stack', name: 'Stack' }}
              currentStepData={currentStepData}
              operationHistory={operationHistory}
            />
            <PseudoCodePanel
              algorithm={{ id: 'stack', name: 'Stack' }}
              currentStep={currentStepData}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
