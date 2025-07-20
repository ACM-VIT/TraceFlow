import React, { useState, useRef } from 'react';
import StackVisualizationArea from '../Algorithms/Stack';
import ExplanationPanel from './ExplanationPanel';
import PseudoCodePanel from './PseudoCodePanel';

export default function StackVisualization() {
  const [array, setArray] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [capacity, setCapacity] = useState('');
  const [appliedCapacity, setAppliedCapacity] = useState(null);
  const [error, setError] = useState('');
  const [popError, setPopError] = useState('');
  const [removingId, setRemovingId] = useState(null);
  const [operationHistory, setOperationHistory] = useState([]);
  const [lastOperation, setLastOperation] = useState({ description: 'The stack is ready.' });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const idCounter = useRef(0);

  const addToHistory = (operation, value) => {
    const timestamp = new Date().toLocaleTimeString();
    setOperationHistory(prev => {
      // Keep history limited to the last 10 operations
      const newHistory = [{ operation, value, timestamp }, ...prev];
      if (newHistory.length > 10) newHistory.pop();
      return newHistory;
    });
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleSetCapacity = () => {
    const cap = Number(capacity);

    if (array.length > 0 && appliedCapacity !== null && cap < array.length) {
      setError("You can't reduce capacity below the current number of elements.");
      return;
    }

    if (capacity === '' || isNaN(cap) || cap < 1 || cap > 100) {
      setError('Please enter a valid capacity between 1 and 100.');
      return;
    }

    setAppliedCapacity(cap);
    setError('');
  };

  const handlePush = () => {
    setError('');
    setPopError('');

    if (appliedCapacity === null) {
      setError("You must set the stack capacity before pushing elements.");
      return;
    }

    if (array.length >= appliedCapacity) {
      setError("Stack Overflow: You can't push an element to a full stack.");
      return;
    }

    const raw = inputValue.trim();
    if (raw === '') return;

    const num = Number(raw);
    if (isNaN(num) || !Number.isInteger(num) || num < -99 || num > 999) {
      setError('Please enter an integer between -99 and 999.');
      return;
    }

    const newItem = { id: idCounter.current++, value: num };
    const newArray = [...array, newItem];
    
    setArray(newArray);
    setLastOperation({
      description: `Pushed ${num} onto the stack.`,
      variables: { top: newArray.length - 1 },
    });
    setInputValue('');
    addToHistory('push', num);
  };

  const handlePop = () => {
    setError('');
    setPopError('');

    if (array.length === 0) {
      setPopError("Stack Underflow: You can't pop from an empty stack.");
      return;
    }

    const removedItem = array[array.length - 1];
    setRemovingId(removedItem.id);

    setTimeout(() => {
      const newArray = array.slice(0, -1);
      setArray(newArray);
      setLastOperation({
        description: `Popped ${removedItem.value} from the stack.`,
        variables: { top: newArray.length > 0 ? newArray.length - 1 : 'null' },
      });
      addToHistory('pop', removedItem.value);
      setRemovingId(null); 
    }, 500);
  };
  
  const handleReset = () => {
    setArray([]);
    setInputValue('');
    setCapacity('');
    setAppliedCapacity(null);
    setError('');
    setPopError('');
    setRemovingId(null);
    setOperationHistory([]);
    setLastOperation({ description: 'Stack has been reset.' });
    idCounter.current = 0;
  };

  return (
    <div className="min-h-screen p-2 sm:p-4 overflow-x-hidden w-full">
      <div className="mx-auto space-y-4 w-full max-w-full sm:max-w-7xl">
        <div className="text-center">
          <h1 className="text-white text-5xl sm:text-6xl font-bold mb-8">Stack</h1>
        </div>

        <div className="flex flex-col items-center gap-3 mb-10">
          <div className="flex gap-3 items-center flex-wrap justify-center">
            <input
              type="number"
              value={capacity}
              min={1}
              max={100}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="Capacity"
              className={`px-4 py-2 rounded-xl bg-gray-800 text-white placeholder-gray-400 w-28 border ${
                error.includes('capacity') ? 'border-red-400' : 'border-gray-600'
              } focus:ring-2 focus:ring-purple-500 outline-none transition-colors`}
            />
            <button
              onClick={handleSetCapacity}
              className="text-base font-bold py-3 px-6 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl hover:scale-105 transition"
            >
              Set Capacity
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-3 items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter value"
              className={`px-4 py-2 rounded-xl bg-gray-800 text-white placeholder-gray-400 w-32 border ${
                error && !error.includes('capacity') ? 'border-red-400' : 'border-gray-600'
              } focus:ring-2 focus:ring-purple-500 outline-none transition-colors`}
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

          {error && (
            <div className="flex justify-center mt-2">
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm max-w-md text-center">
                {error.includes("Overflow") ? <div className="font-bold text-red-300">Overflow</div> : null}
                <div>{error}</div>
              </div>
            </div>
          )}
          {popError && (
            <div className="flex justify-center mt-2">
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm max-w-md text-center">
                 <div className="font-bold text-red-300">Underflow</div>
                 <div>{popError}</div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-9 py-4 gap-6">
            <div className={`transition-all duration-300 ${isFullscreen ? "xl:col-span-9" : "xl:col-span-6"}`}>
                <StackVisualizationArea
                array={array}
                removingId={removingId}
                onReset={handleReset}
                isFullscreen={isFullscreen}
                onToggleFullscreen={toggleFullscreen}
                />
            </div>
            {!isFullscreen && (
                <div className="xl:col-span-3 space-y-5">
                    <ExplanationPanel
                    algorithm={{ id: 'stack', name: 'Stack' }}
                    currentStepData={lastOperation}
                    operationHistory={operationHistory}
                    />
                    <PseudoCodePanel
                    algorithm={{ id: 'stack', name: 'Stack' }}
                    currentStep={lastOperation}
                    />
                </div>
            )}
        </div>
      </div>
    </div>
  );
}