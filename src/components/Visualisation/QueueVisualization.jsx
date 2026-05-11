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
  const [queueType, setQueueType] = useState('linear');
  const [queueState, setQueueState] = useState({
    buffer: [],
    front: -1,
    rear: -1,
    size: 0,
  });
  const [error, setError] = useState('');
  const [capacityError, setCapacityError] = useState(false);
  const [dequeueError, setDequeueError] = useState('');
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

  const buildActiveArray = (state) => {
    if (!state || !Array.isArray(state.buffer) || state.size === 0) return [];
    return state.buffer.filter(Boolean);
  };

  const resetQueueState = (cap) => {
    setQueueState({
      buffer: Array(cap).fill(null),
      front: -1,
      rear: -1,
      size: 0,
    });
    setArray([]);
    setSteps([]);
    setCurrentStep(0);
    setOperationHistory([]);
    setAnimationFlags({});
    lastEnqueuedId.current = null;
  };

  const validateInput = () => {
    const raw = inputValue.trim();
    const num = Number(raw);
    const errors = [];

    if (raw === '') return { ok: false, raw: '', num: null };

    if (isNaN(num) || !Number.isInteger(num)) {
      errors.push('Enter only integers!');
    } else if (num < -99 || num > 999) {
      errors.push('Enter numbers between -99 and 999!');
    }

    if (errors.length > 0) {
      setError(errors.join('\n'));
      return { ok: false, raw, num };
    }

    return { ok: true, raw, num };
  };

  const isCircularLike = (type) => type === 'circular' || type === 'deque';

  const enqueueAtRear = (num) => {
    if (appliedCapacity === null) {
      setError("You must set the queue capacity before enqueuing elements.");
      return;
    }

    const cap = appliedCapacity;
    const state = queueState;
    const isLinearFull = queueType === 'linear' && state.rear === cap - 1;
    const isFull = state.size >= cap || isLinearFull;

    if (isFull) {
      setError("You can't enqueue an element when you have reached the limit.");
      return;
    }

    const newItem = { id: idCounter.current++, value: num };
    lastEnqueuedId.current = newItem.id;
    setAnimationFlags(prev => ({ ...prev, [newItem.id]: 'enqueue' }));

    let newFront = state.front;
    let newRear = state.rear;

    if (state.size === 0) {
      newFront = 0;
      newRear = 0;
    } else if (isCircularLike(queueType)) {
      newRear = (state.rear + 1) % cap;
    } else {
      newRear = state.rear + 1;
    }

    const newBuffer = [...state.buffer];
    newBuffer[newRear] = newItem;
    const newState = {
      buffer: newBuffer,
      front: newFront,
      rear: newRear,
      size: state.size + 1,
    };
    const active = buildActiveArray(newState);

    setQueueState(newState);
    setArray(active);
    setSteps([{
      array: active,
      description: queueType === 'deque'
        ? `Enqueue Rear: inserted ${num}.`
        : `Enqueued ${num} into the queue.`,
      variables: { front: newState.front, rear: newState.rear, size: newState.size },
      queueState: newState,
    }]);
    setCurrentStep(0);
    setInputValue('');
    addToHistory(queueType === 'deque' ? 'enqueueRear' : 'enqueue', num);
  };

  const enqueueAtFront = (num) => {
    if (appliedCapacity === null) {
      setError("You must set the queue capacity before enqueuing elements.");
      return;
    }

    if (queueType !== 'deque') {
      enqueueAtRear(num);
      return;
    }

    const cap = appliedCapacity;
    const state = queueState;
    if (state.size >= cap) {
      setError("You can't enqueue an element when you have reached the limit.");
      return;
    }

    const newItem = { id: idCounter.current++, value: num };
    lastEnqueuedId.current = newItem.id;
    setAnimationFlags(prev => ({ ...prev, [newItem.id]: 'enqueue' }));

    let newFront = state.front;
    let newRear = state.rear;
    if (state.size === 0) {
      newFront = 0;
      newRear = 0;
    } else {
      newFront = (state.front - 1 + cap) % cap;
    }

    const newBuffer = [...state.buffer];
    newBuffer[newFront] = newItem;
    const newState = {
      buffer: newBuffer,
      front: newFront,
      rear: newRear,
      size: state.size + 1,
    };
    const active = buildActiveArray(newState);

    setQueueState(newState);
    setArray(active);
    setSteps([{
      array: active,
      description: `Enqueue Front: inserted ${num}.`,
      variables: { front: newState.front, rear: newState.rear, size: newState.size },
      queueState: newState,
    }]);
    setCurrentStep(0);
    setInputValue('');
    addToHistory('enqueueFront', num);
  };

  const dequeueFromFront = () => {
    const state = queueState;
    if (state.size === 0) {
      setDequeueError("You can't dequeue an element when the queue is empty");
      return;
    }

    const removedIndex = state.front;
    const removedItem = state.buffer[removedIndex];
    if (!removedItem) {
      setDequeueError("You can't dequeue an element when the queue is empty");
      return;
    }

    setAnimationFlags(prev => ({ ...prev, [removedItem.id]: 'dequeue' }));

    setTimeout(() => {
      const newBuffer = [...state.buffer];
      newBuffer[removedIndex] = null;

      const newSize = state.size - 1;
      let newFront = state.front;
      let newRear = state.rear;

      if (newSize === 0) {
        newFront = -1;
        newRear = -1;
      } else if (isCircularLike(queueType)) {
        newFront = (state.front + 1) % appliedCapacity;
      } else {
        newFront = state.front + 1;
      }

      const newState = {
        buffer: newBuffer,
        front: newFront,
        rear: newRear,
        size: newSize,
      };
      const active = buildActiveArray(newState);

      setQueueState(newState);
      setArray(active);
      setSteps([{
        array: active,
        description: queueType === 'deque'
          ? `Dequeue Front: removed ${removedItem.value}.`
          : `Dequeued ${removedItem.value} from the front of the queue.`,
        variables: { front: newState.front, rear: newState.rear, size: newState.size },
        queueState: newState,
      }]);
      setCurrentStep(0);
      addToHistory(queueType === 'deque' ? 'dequeueFront' : 'dequeue', removedItem.value);

      setAnimationFlags(prev => {
        const updated = { ...prev };
        delete updated[removedItem.id];
        return updated;
      });
    }, 500);
  };

  const dequeueFromRear = () => {
    const state = queueState;
    if (state.size === 0) {
      setDequeueError("You can't dequeue an element when the queue is empty");
      return;
    }

    const removedIndex = state.rear;
    const removedItem = state.buffer[removedIndex];
    if (!removedItem) {
      setDequeueError("You can't dequeue an element when the queue is empty");
      return;
    }

    setAnimationFlags(prev => ({ ...prev, [removedItem.id]: 'dequeue' }));

    setTimeout(() => {
      const newBuffer = [...state.buffer];
      newBuffer[removedIndex] = null;

      const newSize = state.size - 1;
      let newFront = state.front;
      let newRear = state.rear;

      if (newSize === 0) {
        newFront = -1;
        newRear = -1;
      } else {
        newRear = (state.rear - 1 + appliedCapacity) % appliedCapacity;
      }

      const newState = {
        buffer: newBuffer,
        front: newFront,
        rear: newRear,
        size: newSize,
      };
      const active = buildActiveArray(newState);

      setQueueState(newState);
      setArray(active);
      setSteps([{
        array: active,
        description: `Dequeue Rear: removed ${removedItem.value}.`,
        variables: { front: newState.front, rear: newState.rear, size: newState.size },
        queueState: newState,
      }]);
      setCurrentStep(0);
      addToHistory('dequeueRear', removedItem.value);

      setAnimationFlags(prev => {
        const updated = { ...prev };
        delete updated[removedItem.id];
        return updated;
      });
    }, 500);
  };

  const handleSetCapacity = () => {
    const cap = Number(capacity);

    if (capacity === '' || isNaN(cap) || cap < 1) {
      setError('Please enter a valid queue capacity.');
      setCapacityError(true);
      return;
    }

    setAppliedCapacity(cap);
    resetQueueState(cap);
    setError('');
    setDequeueError('');
    setCapacityError(false);
  };

  const handleEnqueue = () => {
    setError('');
    setDequeueError('');

    const { ok, num } = validateInput();
    if (!ok) return;
    enqueueAtRear(num);
  };

  const handleDequeue = () => {
    setDequeueError('');
    setError('');
    dequeueFromFront();
  };

  const handleEnqueueFront = () => {
    setError('');
    setDequeueError('');
    const { ok, num } = validateInput();
    if (!ok) return;
    enqueueAtFront(num);
  };

  const handleDequeueRear = () => {
    setDequeueError('');
    setError('');
    dequeueFromRear();
  };

  const handleQueueTypeChange = (type) => {
    setQueueType(type);
    setError('');
    setDequeueError('');
    if (appliedCapacity !== null) {
      resetQueueState(appliedCapacity);
    } else {
      setArray([]);
      setSteps([]);
      setCurrentStep(0);
      setOperationHistory([]);
      setAnimationFlags({});
    }
  };

  const currentStepData = steps[currentStep] || { array, description: '', queueState };
  const currentQueueState = currentStepData.queueState || queueState;
  const visualArray = appliedCapacity !== null ? currentQueueState.buffer : [];
  const frontIndex = currentQueueState.front >= 0 ? currentQueueState.front : (appliedCapacity !== null ? 0 : null);
  const rearIndex = currentQueueState.rear >= 0 ? currentQueueState.rear : (appliedCapacity !== null ? 0 : null);
  const algorithmName = queueType === 'deque' ? 'Double Ended Queue' : queueType === 'circular' ? 'Circular Queue' : 'Linear Queue';

  return (
    <div className="min-h-screen p-2 sm:p-4 overflow-x-hidden w-full min-w-0 max-w-full">
      <div className="mx-auto space-y-4 transition-all duration-300 w-full max-w-full sm:max-w-7xl sm:w-auto sm:min-w-[0]">
        <div className="text-center">
          <h2 className="text-white text-[64px] font-bold mb-8">Queue</h2>
        </div>

        <div className="flex flex-col items-center gap-3 mb-10">
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => handleQueueTypeChange('linear')}
              className={`text-sm sm:text-base font-bold py-3 px-4 rounded-xl bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white transition hover:scale-105 ${
                queueType === 'linear' ? 'ring-2 ring-purple-300' : 'opacity-85 hover:opacity-100'
              }`}
            >
              Linear Queue
            </button>
            <button
              onClick={() => handleQueueTypeChange('deque')}
              className={`text-sm sm:text-base font-bold py-3 px-4 rounded-xl bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white transition hover:scale-105 ${
                queueType === 'deque' ? 'ring-2 ring-purple-300' : 'opacity-85 hover:opacity-100'
              }`}
            >
              Double Ended Queue
            </button>
            <button
              onClick={() => handleQueueTypeChange('circular')}
              className={`text-sm sm:text-base font-bold py-3 px-4 rounded-xl bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white transition hover:scale-105 ${
                queueType === 'circular' ? 'ring-2 ring-purple-300' : 'opacity-85 hover:opacity-100'
              }`}
            >
              Circular Queue
            </button>
          </div>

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

            {queueType === 'deque' ? (
              <>
                <button
                  onClick={handleEnqueueFront}
                  className="text-base font-bold py-3 px-4 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl hover:scale-105 transition"
                >
                  Enqueue Front
                </button>
                <button
                  onClick={handleEnqueue}
                  className="text-base font-bold py-3 px-4 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl hover:scale-105 transition"
                >
                  Enqueue Rear
                </button>
                <button
                  onClick={handleDequeue}
                  className="text-base font-bold py-3 px-4 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl hover:scale-105 transition"
                >
                  Dequeue Front
                </button>
                <button
                  onClick={handleDequeueRear}
                  className="text-base font-bold py-3 px-4 bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl hover:scale-105 transition"
                >
                  Dequeue Rear
                </button>
              </>
            ) : (
              <>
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
              </>
            )}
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
              array={visualArray}
              frontIndex={frontIndex}
              rearIndex={rearIndex}
              queueType={queueType}
              queueSize={currentQueueState.size}
              queueCapacity={appliedCapacity}
              useQueueSlots={appliedCapacity !== null}
              lastEnqueuedId={lastEnqueuedId.current}
              animationFlags={animationFlags}
              algorithm={{ id: 'queue', name: algorithmName }}
            />
          </div>

          <div className="xl:col-span-3 space-y-5">
            <ExplanationPanel
              algorithm={{ id: 'queue', name: algorithmName }}
              currentStepData={currentStepData}
              operationHistory={operationHistory}
            />
            <PseudoCodePanel
              algorithm={{ id: 'queue', name: algorithmName }}
              currentStep={currentStepData}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
