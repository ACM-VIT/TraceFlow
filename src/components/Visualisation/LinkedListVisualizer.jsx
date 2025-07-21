import React, { useState, useRef } from 'react';
import LinkedListVisualizationArea from './LinkedListVisualizationArea';
import LinkedListExplanationPanel from './LinkedListExplanationPanel';
import PseudoCodePanel from './PseudoCodePanel';

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
const INITIAL_LIST = [10, 20, 30].map((v, i) => ({ id: i + 1, value: v }));

function parseListInput(input, idStart = 1) {
  let id = idStart;
  return input
    .split(',')
    .map(v => v.trim())
    .filter(v => v !== '')
    .map(Number)
    .filter(v => !isNaN(v))
    .slice(0, 8)
    .map(v => ({ id: id++, value: v }));
}

export default function LinkedListVisualizer() {
  const [list, setList] = useState(INITIAL_LIST);
  const [operation, setOperation] = useState('insert');
  const [position, setPosition] = useState('start');
  const [inputValue, setInputValue] = useState('');
  const [indexValue, setIndexValue] = useState('');
  const [error, setError] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [history, setHistory] = useState([]);
  const [inputMode, setInputMode] = useState('custom');
  const [customInput, setCustomInput] = useState('');
  const [randomSize, setRandomSize] = useState(5);
  const [inputError, setInputError] = useState('');
  const [lastAction, setLastAction] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [justDeleted, setJustDeleted] = useState(false);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const idCounter = useRef(INITIAL_LIST.length + 1);

  const handleAction = () => {
    let actionDesc = '';
    let newSteps = [];
    // Insertion
    if (operation === 'insert') {
      if (list.length >= 8) {
        setError('Maximum 8 elements allowed in the linked list.');
        return;
      }
      let idx;
      if (position === 'start') idx = 0;
      else if (position === 'end') idx = list.length;
      else idx = clamp(Number(indexValue), 0, list.length);
      if (inputValue === '' || isNaN(Number(inputValue))) {
        setError('Enter a valid number to insert.');
        return;
      }
      const val = Number(inputValue);
      if (val < -99 || val > 999) {
        setError('Enter a value between -99 and 999.');
        return;
      }
      if (position === 'index' && (indexValue === '' || isNaN(Number(indexValue)) || idx > list.length)) {
        setError('Enter a valid index.');
        return;
      }
      const node = { id: idCounter.current++, value: val };
      // 1. Start
      newSteps.push({
        array: [...list],
        description:
          position === 'start'
            ? 'Insert at beginning'
            : position === 'end'
            ? 'Insert at end'
            : 'Insert at index',
        variables: { index: idx, value: val },
      });
      // 2. Traverse (for index)
      if (position === 'index' && idx > 0) {
        for (let i = 0; i < idx; i++) {
          newSteps.push({
            array: [...list],
            description: `Traverse to node ${i}`,
            variables: { current: i, target: idx },
          });
        }
      }
      // 3. Create new node
      newSteps.push({
        array: [...list],
        description: 'Create new node',
        variables: { value: val },
      });
      // 4. Insert node
      const newArr = [...list.slice(0, idx), node, ...list.slice(idx)];
      newSteps.push({
        array: newArr,
        description:
          position === 'start'
            ? 'Insert at beginning (complete)'
            : position === 'end'
            ? 'Insert at end (complete)'
            : 'Insert at index (complete)',
        variables: { index: idx, value: val },
      });
      setSteps(newSteps);
      setCurrentStep(0);
      setList(newArr);
      setLastAction({ type: 'insert', position, id: node.id });
      setInputValue('');
      setIndexValue('');
      setError('');
      setJustDeleted(false);
      actionDesc = `Inserted ${val} at ${position}${position === 'index' ? ` (index ${idx})` : ''}`;
      //Deletion
    } else if (operation === 'delete') {
      if (list.length === 0) {
        setError('Nothing to delete.');
        return;
      }
      let idx;
      if (position === 'start') idx = 0;
      else if (position === 'end') idx = list.length - 1;
      else idx = clamp(Number(indexValue), 0, list.length - 1);
      if (position === 'index' && (indexValue === '' || isNaN(Number(indexValue)) || idx >= list.length)) {
        setError('Enter a valid index.');
        return;
      }
      const node = list[idx];
      // 1. Start
      newSteps.push({
        array: [...list],
        description:
          position === 'start'
            ? 'Delete from beginning'
            : position === 'end'
            ? 'Delete from end'
            : 'Delete at index',
        variables: { index: idx, value: node.value },
      });
      // 2. Traverse (for index)
      if (position === 'index' && idx > 0) {
        for (let i = 0; i < idx; i++) {
          newSteps.push({
            array: [...list],
            description: `Traverse to node ${i}`,
            variables: { current: i, target: idx },
          });
        }
      }
      // 3. Delete node
      const newArr = list.filter((n, i) => i !== idx);
      newSteps.push({
        array: newArr,
        description:
          position === 'start'
            ? 'Delete from beginning (complete)'
            : position === 'end'
            ? 'Delete from end (complete)'
            : 'Delete at index (complete)',
        variables: { index: idx, value: node.value },
      });
      setSteps(newSteps);
      setCurrentStep(0);
      setLastAction({ type: 'delete', position, id: node.id });
      setDeletingId(node.id);
      setJustDeleted(false);
      setTimeout(() => {
        setList(prev => prev.filter(n => n.id !== node.id));
        setLastAction(null);
        setDeletingId(null);
        setJustDeleted(true);
        setTimeout(() => setJustDeleted(false), 400);
      }, 700);
      setIndexValue('');
      setError('');
      actionDesc = `Deleted ${node.value} at ${position}${position === 'index' ? ` (index ${idx})` : ''}`;
    }
    if (actionDesc) setHistory(h => [actionDesc, ...h].slice(0, 10));
  };

  const handleFullscreenChange = (val) => setIsFullscreen(val);
  const handleReset = () => {
    setList(INITIAL_LIST);
    setHistory([]);
  };

  const handleInputModeChange = (mode) => {
    setInputMode(mode);
    setCustomInput('');
    setRandomSize(5);
    setInputError('');
  };
  const handleCustomInputChange = (e) => {
    setCustomInput(e.target.value);
    setInputError('');
  };
  const handleRandomSizeChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setRandomSize(val ? Math.max(1, Math.min(8, Number(val))) : '');
  };
  const handleGenerateList = () => {
    setInputError('');
    if (inputMode === 'custom') {
      if (customInput.trim() === '') {
        setList(INITIAL_LIST);
        setHistory([]);
        return;
      }
      const values = parseListInput(customInput, idCounter.current);
      idCounter.current += values.length;
      setList(values);
      setHistory([]);
    } else {
      const size = Number(randomSize) || 5;
      const min = -99, max = 999;
      const values = Array(size).fill(0).map(() => ({ id: idCounter.current++, value: Math.floor(Math.random() * (max - min + 1)) + min }));
      setList(values);
      setHistory([]);
    }
  };

  // For visualization and pseudo code panel, use current step if available
  const currentStepData = steps[currentStep] || { array: list, description: '' };

  return (
    <div className="min-h-screen w-full">
      <div className={`mx-auto space-y-4 transition-all duration-300 w-full min-w-0 max-w-full sm:max-w-7xl sm:w-auto sm:min-w-[0] ${isFullscreen ? 'sm:max-w-[95vw]' : ''}`}>
        <div className="flex flex-col items-center justify-center mt-8 mb-16">
          <div className="flex gap-2 mb-6 justify-center">
            {['custom', 'random'].map((m) => (
              <button
                key={m}
                onClick={() => handleInputModeChange(m)}
                className={`
                  text-base sm:text-lg font-bold py-3 px-4 sm:px-8 border-none cursor-pointer outline-none transition-all duration-300
                  transform hover:scale-105 hover:shadow-lg relative overflow-hidden
                  ${inputMode === m
                    ? 'bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white shadow-lg'
                    : 'bg-[#23223a]/80 backdrop-blur-sm text-[#bdbdbd] hover:bg-[#2a2940]/80'
                  }
                  ${m === 'custom' ? 'rounded-l-2xl' : 'rounded-r-2xl'}
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
                <span className="relative z-10">
                  {m === 'custom' ? 'Custom' : 'Random'}
                </span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-5 mb-4 justify-center">
            {inputMode === 'random' && (
              <>
                <span className="text-white text-lg sm:text-xl font-semibold">List Size:</span>
                <input
                  type="text"
                  value={randomSize}
                  onChange={handleRandomSizeChange}
                  className="bg-[#23223a]/80 backdrop-blur-sm text-white border border-gray-600/50 rounded-xl py-3 px-5 text-lg w-16 outline-none text-center focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                />
              </>
            )}
            {inputMode === 'custom' && (
              <div className="relative w-sm">
                <input
                  type="text"
                  value={customInput}
                  onChange={handleCustomInputChange}
                  placeholder="e.g. 5, 8, 12, 7, ... (max 8 elements)"
                  className={`bg-[#23223a]/80 backdrop-blur-sm text-white border ${inputError ? 'border-red-400' : 'border-gray-600/50'
                    } rounded-xl py-3 px-8 text-base sm:text-lg w-full outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400`}
                />
              </div>
            )}
            <button
              onClick={handleGenerateList}
              className="bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white border-none rounded-xl py-3 px-10 font-bold text-lg cursor-pointer outline-none sm:ml-2 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
              <span className="relative z-10">Generate</span>
            </button>
          </div>
          {inputError && (
            <div className="flex justify-center mb-2">
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm max-w-md text-center">
                {inputError}
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-8 justify-center">
          <select
            value={operation}
            onChange={e => setOperation(e.target.value)}
            className="bg-[#23223a]/80 text-white rounded-lg px-3 py-2 border border-gray-600/50 focus:ring-2 focus:ring-purple-500"
          >
            <option value="insert">Insert</option>
            <option value="delete">Delete</option>
          </select>
          <select
            value={position}
            onChange={e => setPosition(e.target.value)}
            className="bg-[#23223a]/80 text-white rounded-lg px-3 py-2 border border-gray-600/50 focus:ring-2 focus:ring-purple-500"
          >
            <option value="start">at Start</option>
            <option value="end">at End</option>
            <option value="index">at Index</option>
          </select>
          {operation === 'insert' && (
            <input
              type="number"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Value"
              min={-99}
              max={999}
              className="bg-[#23223a]/80 text-white border border-gray-600/50 rounded-lg px-3 py-2 w-24 focus:ring-2 focus:ring-purple-500"
            />
          )}
          {position === 'index' && (
            <input
              type="number"
              min={0}
              max={list.length - (operation === 'delete' ? 1 : 0)}
              value={indexValue}
              onChange={e => setIndexValue(e.target.value)}
              placeholder="Index"
              className="bg-[#23223a]/80 text-white border border-gray-600/50 rounded-lg px-3 py-2 w-20 focus:ring-2 focus:ring-purple-500"
            />
          )}
          <button
            className="bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl py-2 px-5 font-bold text-base cursor-pointer outline-none shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            onClick={handleAction}
          >
            {operation === 'insert' ? 'Insert' : 'Delete'}
          </button>
        </div>
        {error && (
          <div className="flex justify-center mt-2">
            <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm max-w-md text-center">
              {error}
            </div>
          </div>
        )}
        {isFullscreen ? (
          <div className="relative mt-16">
            <div className="w-full">
              <LinkedListVisualizationArea
                data={list}
                isFullscreen={isFullscreen}
                onFullscreenChange={handleFullscreenChange}
                onReset={handleReset}
                history={history}
                lastAction={lastAction}
                deletingId={deletingId}
                justDeleted={justDeleted}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-10 gap-4 mt-16">
            <div className={`xl:col-span-7`}>
              <LinkedListVisualizationArea
                data={currentStepData.array}
                isFullscreen={isFullscreen}
                onFullscreenChange={handleFullscreenChange}
                onReset={handleReset}
                history={history}
                lastAction={lastAction}
                deletingId={deletingId}
                justDeleted={justDeleted}
              />
            </div>
            <div className="xl:col-span-3 space-y-5">
              <LinkedListExplanationPanel history={history} />
              <PseudoCodePanel algorithm={{ id: 'linkedlist', name: 'Linked List' }} currentStep={currentStepData} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 