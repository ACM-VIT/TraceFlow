import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  Suspense,
  lazy,
} from "react";

const LinkedListVisualizationArea = lazy(
  () => import("./LinkedListVisualizationArea"),
);
const LinkedListExplanationPanel = lazy(
  () => import("./LinkedListExplanationPanel"),
);
const PseudoCodePanel = lazy(() => import("./PseudoCodePanel"));

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
const INITIAL_LIST = [10, 20, 30].map((v, i) => ({ id: i + 1, value: v }));

const LIST_TYPES = [
  { id: "singly", label: "Singly" },
  { id: "doubly", label: "Doubly" },
  { id: "circular", label: "Circular" },
  { id: "tortoise-hare", label: "Tortoise & Hare" },
];

function parseListInput(input, idStart = 1) {
  let id = idStart;
  return input
    .split(",")
    .map((v) => v.trim())
    .filter((v) => v !== "")
    .map(Number)
    .filter((v) => !isNaN(v))
    .slice(0, 8)
    .map((v) => ({ id: id++, value: v }));
}

function getAlgorithmId(listType) {
  if (listType === "doubly") return "doublylinkedlist";
  if (listType === "circular") return "circularlinkedlist";
  if (listType === "tortoise-hare") return "tortoisehare";
  return "linkedlist";
}

function VisualizationSkeleton() {
  return (
    <div
      className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ minHeight: "700px" }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
          <div className="h-7 w-48 bg-gray-700/50 rounded-lg animate-pulse"></div>
          <div className="flex gap-2">
            <div className="h-8 w-8 bg-gray-700/50 rounded-lg animate-pulse"></div>
            <div className="h-8 w-8 bg-gray-700/50 rounded-lg animate-pulse"></div>
          </div>
        </div>
        <div className="flex-1 p-6 flex items-center justify-center">
          <div className="flex items-center gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-[72px] h-[72px] rounded-2xl bg-gray-700/30 border-2 border-gray-600/20 animate-pulse"></div>
                {i < 3 && (
                  <div className="w-8 h-0.5 bg-gray-600/30 animate-pulse"></div>
                )}
              </div>
            ))}
            <div className="w-[72px] h-[72px] rounded-2xl border-2 border-dashed border-gray-600/20 flex items-center justify-center">
              <span className="text-gray-600 text-sm">null</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PanelSkeleton({ height = "340px" }) {
  return (
    <div
      className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden"
      style={{ height }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
          <div className="h-5 w-32 bg-gray-700/50 rounded animate-pulse"></div>
        </div>
        <div className="p-6 space-y-3">
          <div className="h-4 w-3/4 bg-gray-700/30 rounded animate-pulse"></div>
          <div className="h-4 w-1/2 bg-gray-700/30 rounded animate-pulse"></div>
          <div className="h-4 w-2/3 bg-gray-700/30 rounded animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

export default function LinkedListVisualizer() {
  const [listType, setListType] = useState("singly");
  const [list, setList] = useState(INITIAL_LIST);
  const [operation, setOperation] = useState("insert");
  const [position, setPosition] = useState("start");
  const [inputValue, setInputValue] = useState("");
  const [indexValue, setIndexValue] = useState("");
  const [error, setError] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [history, setHistory] = useState([]);
  const [inputMode, setInputMode] = useState("custom");
  const [customInput, setCustomInput] = useState("");
  const [randomSize, setRandomSize] = useState(5);
  const [inputError, setInputError] = useState("");
  const [lastAction, setLastAction] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [justDeleted, setJustDeleted] = useState(false);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [operationLock, setOperationLock] = useState(false);
  const idCounter = useRef(INITIAL_LIST.length + 1);
  const deleteTimeoutRef = useRef(null);

  // Tortoise & Hare state
  const [thRunning, setThRunning] = useState(false);
  const [thPaused, setThPaused] = useState(false);
  const [thFinished, setThFinished] = useState(false);
  const [tortoiseIdx, setTortoiseIdx] = useState(null);
  const [hareIdx, setHareIdx] = useState(null);
  const [tortoiseMet, setTortoiseMet] = useState(false);
  const [cycleTargetIdx, setCycleTargetIdx] = useState(null);
  const [thCycleNode, setThCycleNode] = useState("");
  const [thSpeed, setThSpeed] = useState(800);
  const [thStepCount, setThStepCount] = useState(0);
  const thIntervalRef = useRef(null);
  const thStateRef = useRef({ tortoise: 0, hare: 0, running: false });

  const resetThState = useCallback(() => {
    setThRunning(false);
    setThPaused(false);
    setThFinished(false);
    setTortoiseIdx(null);
    setHareIdx(null);
    setTortoiseMet(false);
    setThStepCount(0);
    thStateRef.current = { tortoise: 0, hare: 0, running: false };
    if (thIntervalRef.current) {
      clearInterval(thIntervalRef.current);
      thIntervalRef.current = null;
    }
  }, []);

  // When list type changes, reset TH state
  useEffect(() => {
    resetThState();
  }, [listType, resetThState]);

  // Cleanup intervals and timeouts on unmount
  useEffect(() => {
    return () => {
      if (thIntervalRef.current) clearInterval(thIntervalRef.current);
      if (deleteTimeoutRef.current) clearTimeout(deleteTimeoutRef.current);
    };
  }, []);

  const getCycleTarget = useCallback(() => {
    if (thCycleNode === "" || thCycleNode === "none") return null;
    const idx = Number(thCycleNode);
    if (isNaN(idx) || idx < 0 || idx >= list.length) return null;
    return idx;
  }, [thCycleNode, list.length]);

  const getNextIndex = useCallback(
    (currentIdx, cycleTarget) => {
      if (currentIdx === null || currentIdx === undefined) return null;
      const nextIdx = currentIdx + 1;
      if (nextIdx >= list.length) {
        if (
          cycleTarget !== null &&
          cycleTarget !== undefined &&
          cycleTarget >= 0
        ) {
          return cycleTarget;
        }
        return null;
      }
      return nextIdx;
    },
    [list.length],
  );

  const doThStep = useCallback(() => {
    const cycleTarget = getCycleTarget();
    const state = thStateRef.current;

    if (!state.running) return;

    let newTortoise = state.tortoise;
    let newHare = state.hare;

    // Tortoise moves 1 step
    newTortoise = getNextIndex(newTortoise, cycleTarget);

    // Hare moves 2 steps
    newHare = getNextIndex(newHare, cycleTarget);
    if (newHare !== null) {
      newHare = getNextIndex(newHare, cycleTarget);
    }

    // Check if hare fell off the list (no cycle)
    if (newHare === null || newTortoise === null) {
      setTortoiseIdx(newTortoise);
      setHareIdx(newHare);
      setThFinished(true);
      setThRunning(false);
      setTortoiseMet(false);
      state.running = false;
      if (thIntervalRef.current) {
        clearInterval(thIntervalRef.current);
        thIntervalRef.current = null;
      }
      setHistory((h) =>
        ["Tortoise & Hare: No cycle detected (hare reached end)", ...h].slice(
          0,
          10,
        ),
      );
      return;
    }

    state.tortoise = newTortoise;
    state.hare = newHare;
    setTortoiseIdx(newTortoise);
    setHareIdx(newHare);
    setThStepCount((c) => c + 1);

    // Check if they met
    if (newTortoise === newHare) {
      setTortoiseMet(true);
      setThFinished(true);
      setThRunning(false);
      state.running = false;
      if (thIntervalRef.current) {
        clearInterval(thIntervalRef.current);
        thIntervalRef.current = null;
      }
      setHistory((h) =>
        [
          `Tortoise & Hare: Cycle detected at node index ${newTortoise}!`,
          ...h,
        ].slice(0, 10),
      );
    }
  }, [getCycleTarget, getNextIndex]);

  const handleThStart = useCallback(() => {
    if (list.length < 2) {
      setError("Need at least 2 nodes for Tortoise & Hare.");
      return;
    }
    resetThState();
    setError("");

    const cycleTarget = getCycleTarget();
    setTortoiseIdx(0);
    setHareIdx(0);
    setThRunning(true);
    setThFinished(false);
    setTortoiseMet(false);

    thStateRef.current = { tortoise: 0, hare: 0, running: true };

    setHistory((h) =>
      [
        `Tortoise & Hare: Started ${cycleTarget !== null && cycleTarget !== undefined && cycleTarget >= 0 ? `(cycle at node ${cycleTarget})` : "(no cycle)"}`,
        ...h,
      ].slice(0, 10),
    );

    thIntervalRef.current = setInterval(() => {
      doThStep();
    }, thSpeed);
  }, [list.length, resetThState, getCycleTarget, doThStep, thSpeed]);

  const handleThPause = useCallback(() => {
    if (thIntervalRef.current) {
      clearInterval(thIntervalRef.current);
      thIntervalRef.current = null;
    }
    setThPaused(true);
    setThRunning(false);
    thStateRef.current.running = false;
  }, []);

  const handleThResume = useCallback(() => {
    setThPaused(false);
    setThRunning(true);
    thStateRef.current.running = true;

    thIntervalRef.current = setInterval(() => {
      doThStep();
    }, thSpeed);
  }, [doThStep, thSpeed]);

  const handleThStepOnce = useCallback(() => {
    if (thFinished) return;
    if (!thRunning && !thPaused && tortoiseIdx === null) {
      if (list.length < 2) {
        setError("Need at least 2 nodes for Tortoise & Hare.");
        return;
      }
      const cycleTarget = getCycleTarget();
      setTortoiseIdx(0);
      setHareIdx(0);
      setThPaused(true);
      thStateRef.current = { tortoise: 0, hare: 0, running: true };
      setHistory((h) =>
        [
          `Tortoise & Hare: Stepping ${cycleTarget !== null && cycleTarget !== undefined && cycleTarget >= 0 ? `(cycle at node ${cycleTarget})` : "(no cycle)"}`,
          ...h,
        ].slice(0, 10),
      );
      return;
    }
    if (thIntervalRef.current) {
      clearInterval(thIntervalRef.current);
      thIntervalRef.current = null;
    }
    setThRunning(false);
    setThPaused(true);
    thStateRef.current.running = true;
    doThStep();
  }, [
    thFinished,
    thRunning,
    thPaused,
    tortoiseIdx,
    list.length,
    getCycleTarget,
    doThStep,
  ]);

  const handleThReset = useCallback(() => {
    resetThState();
    setCycleTargetIdx(null);
  }, [resetThState]);

  const handleAction = () => {
    if (operationLock) return;

    let actionDesc = "";
    let newSteps = [];

    if (operation === "insert") {
      if (list.length >= 8) {
        setError("Maximum 8 elements allowed in the linked list.");
        return;
      }
      let idx;
      if (position === "start") idx = 0;
      else if (position === "end") idx = list.length;
      else idx = clamp(Number(indexValue), 0, list.length);
      if (inputValue === "" || isNaN(Number(inputValue))) {
        setError("Enter a valid number to insert.");
        return;
      }
      const val = Number(inputValue);
      if (val < -99 || val > 999) {
        setError("Enter a value between -99 and 999.");
        return;
      }
      if (
        position === "index" &&
        (indexValue === "" || isNaN(Number(indexValue)) || idx > list.length)
      ) {
        setError("Enter a valid index.");
        return;
      }
      const node = { id: idCounter.current++, value: val };

      // Build steps for pseudo-code display
      newSteps.push({
        array: [...list],
        description:
          position === "start"
            ? "Insert at beginning"
            : position === "end"
              ? "Insert at end"
              : "Insert at index",
        variables: { index: idx, value: val },
      });
      if (position === "index" && idx > 0) {
        for (let i = 0; i < idx; i++) {
          newSteps.push({
            array: [...list],
            description: `Traverse to node ${i}`,
            variables: { current: i, target: idx },
          });
        }
      }
      newSteps.push({
        array: [...list],
        description: "Create new node",
        variables: { value: val },
      });
      const newArr = [...list.slice(0, idx), node, ...list.slice(idx)];
      newSteps.push({
        array: newArr,
        description:
          position === "start"
            ? "Insert at beginning (complete)"
            : position === "end"
              ? "Insert at end (complete)"
              : "Insert at index (complete)",
        variables: { index: idx, value: val },
      });

      setSteps(newSteps);
      setCurrentStep(newSteps.length - 1);
      setList(newArr);
      setLastAction({ type: "insert", position, id: node.id });
      setInputValue("");
      setIndexValue("");
      setError("");
      setJustDeleted(false);
      actionDesc = `Inserted ${val} at ${position}${position === "index" ? ` (index ${idx})` : ""}`;
      if (listType === "tortoise-hare") resetThState();
    } else if (operation === "delete") {
      if (list.length === 0) {
        setError("Nothing to delete.");
        return;
      }
      let idx;
      if (position === "start") idx = 0;
      else if (position === "end") idx = list.length - 1;
      else idx = clamp(Number(indexValue), 0, list.length - 1);
      if (
        position === "index" &&
        (indexValue === "" || isNaN(Number(indexValue)) || idx >= list.length)
      ) {
        setError("Enter a valid index.");
        return;
      }
      const node = list[idx];

      // Build steps for pseudo-code display
      newSteps.push({
        array: [...list],
        description:
          position === "start"
            ? "Delete from beginning"
            : position === "end"
              ? "Delete from end"
              : "Delete at index",
        variables: { index: idx, value: node.value },
      });
      if (position === "index" && idx > 0) {
        for (let i = 0; i < idx; i++) {
          newSteps.push({
            array: [...list],
            description: `Traverse to node ${i}`,
            variables: { current: i, target: idx },
          });
        }
      }
      const newArr = list.filter((n, i) => i !== idx);
      newSteps.push({
        array: newArr,
        description:
          position === "start"
            ? "Delete from beginning (complete)"
            : position === "end"
              ? "Delete from end (complete)"
              : "Delete at index (complete)",
        variables: { index: idx, value: node.value },
      });

      setSteps(newSteps);
      setCurrentStep(0);
      setLastAction({ type: "delete", position, id: node.id });
      setDeletingId(node.id);
      setJustDeleted(false);
      setOperationLock(true);
      setError("");

      // Clear any pending delete timeout
      if (deleteTimeoutRef.current) {
        clearTimeout(deleteTimeoutRef.current);
      }

      deleteTimeoutRef.current = setTimeout(() => {
        setList((prev) => prev.filter((n) => n.id !== node.id));
        setCurrentStep(newSteps.length - 1);
        setLastAction(null);
        setDeletingId(null);
        setJustDeleted(true);
        setOperationLock(false);
        deleteTimeoutRef.current = null;
        setTimeout(() => setJustDeleted(false), 400);
      }, 700);

      setIndexValue("");
      actionDesc = `Deleted ${node.value} at ${position}${position === "index" ? ` (index ${idx})` : ""}`;
      if (listType === "tortoise-hare") resetThState();
    }
    if (actionDesc) setHistory((h) => [actionDesc, ...h].slice(0, 10));
  };

  const handleFullscreenChange = (val) => setIsFullscreen(val);
  const handleReset = () => {
    // Cancel any pending delete
    if (deleteTimeoutRef.current) {
      clearTimeout(deleteTimeoutRef.current);
      deleteTimeoutRef.current = null;
    }
    setOperationLock(false);
    setDeletingId(null);
    setLastAction(null);
    setJustDeleted(false);
    setList(INITIAL_LIST);
    setHistory([]);
    setSteps([]);
    setCurrentStep(0);
    resetThState();
    setThCycleNode("");
    setError("");
    idCounter.current = INITIAL_LIST.length + 1;
  };

  const handleInputModeChange = (mode) => {
    setInputMode(mode);
    setCustomInput("");
    setRandomSize(5);
    setInputError("");
  };
  const handleCustomInputChange = (e) => {
    setCustomInput(e.target.value);
    setInputError("");
  };
  const handleRandomSizeChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setRandomSize(val ? Math.max(1, Math.min(8, Number(val))) : "");
  };
  const handleGenerateList = () => {
    if (operationLock) return;
    setInputError("");
    resetThState();
    setSteps([]);
    setCurrentStep(0);
    setLastAction(null);
    setDeletingId(null);
    setJustDeleted(false);
    if (inputMode === "custom") {
      if (customInput.trim() === "") {
        setList(INITIAL_LIST);
        setHistory([]);
        idCounter.current = INITIAL_LIST.length + 1;
        return;
      }
      const values = parseListInput(customInput, idCounter.current);
      idCounter.current += values.length;
      setList(values);
      setHistory([]);
    } else {
      const size = Number(randomSize) || 5;
      const min = -99,
        max = 999;
      const values = Array(size)
        .fill(0)
        .map(() => ({
          id: idCounter.current++,
          value: Math.floor(Math.random() * (max - min + 1)) + min,
        }));
      setList(values);
      setHistory([]);
    }
  };

  const handleListTypeChange = (type) => {
    if (operationLock) return;
    setListType(type);
    setError("");
    resetThState();
    setThCycleNode("");
    setSteps([]);
    setCurrentStep(0);
    setLastAction(null);
    setDeletingId(null);
  };

  // Use the live list for visualization (not steps array) so changes show immediately
  const currentStepData = steps[currentStep] || {
    array: list,
    description: "",
  };
  const computedCycleTargetIdx = getCycleTarget();

  return (
    <div className="min-h-screen w-full">
      <div
        className={`mx-auto space-y-4 transition-all duration-300 w-full min-w-0 max-w-full sm:max-w-7xl sm:w-auto sm:min-w-[0] ${isFullscreen ? "sm:max-w-[95vw]" : ""}`}
      >
        {/* List Type Tabs - always interactive, never blocked by lazy loading */}
        <div className="flex justify-center mt-6 mb-2">
          <div className="flex bg-[#181828]/80 backdrop-blur-sm rounded-2xl p-1 border border-gray-700/30">
            {LIST_TYPES.map((type, i) => (
              <button
                key={type.id}
                onClick={() => handleListTypeChange(type.id)}
                className={`
                  relative text-sm sm:text-base font-semibold py-2.5 px-4 sm:px-6 border-none cursor-pointer outline-none transition-all duration-300
                  ${i === 0 ? "rounded-l-xl" : ""} ${i === LIST_TYPES.length - 1 ? "rounded-r-xl" : ""}
                  ${
                    listType === type.id
                      ? "bg-gradient-to-b from-[#6D35E5] to-[#3a1d80] text-white shadow-lg shadow-purple-900/30"
                      : "text-gray-400 hover:text-gray-200 hover:bg-[#23223a]/60"
                  }
                `}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Section - always interactive */}
        <div className="flex flex-col items-center justify-center mt-4 mb-12">
          <div className="flex gap-2 mb-6 justify-center">
            {["custom", "random"].map((m) => (
              <button
                key={m}
                onClick={() => handleInputModeChange(m)}
                className={`
                  text-base sm:text-lg font-bold py-3 px-4 sm:px-8 border-none cursor-pointer outline-none transition-all duration-300
                  transform hover:scale-105 hover:shadow-lg relative overflow-hidden
                  ${
                    inputMode === m
                      ? "bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white shadow-lg"
                      : "bg-[#23223a]/80 backdrop-blur-sm text-[#bdbdbd] hover:bg-[#2a2940]/80"
                  }
                  ${m === "custom" ? "rounded-l-2xl" : "rounded-r-2xl"}
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
                <span className="relative z-10">
                  {m === "custom" ? "Custom" : "Random"}
                </span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-5 mb-4 justify-center">
            {inputMode === "random" && (
              <>
                <span className="text-white text-lg sm:text-xl font-semibold">
                  List Size:
                </span>
                <input
                  type="text"
                  value={randomSize}
                  onChange={handleRandomSizeChange}
                  className="bg-[#23223a]/80 backdrop-blur-sm text-white border border-gray-600/50 rounded-xl py-3 px-5 text-lg w-16 outline-none text-center focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                />
              </>
            )}
            {inputMode === "custom" && (
              <div className="relative w-sm">
                <input
                  type="text"
                  value={customInput}
                  onChange={handleCustomInputChange}
                  placeholder="e.g. 5, 8, 12, 7, ... (max 8 elements)"
                  className={`bg-[#23223a]/80 backdrop-blur-sm text-white border ${
                    inputError ? "border-red-400" : "border-gray-600/50"
                  } rounded-xl py-3 px-8 text-base sm:text-lg w-full outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400`}
                />
              </div>
            )}
            <button
              onClick={handleGenerateList}
              disabled={operationLock}
              className={`bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white border-none rounded-xl py-3 px-10 font-bold text-lg cursor-pointer outline-none sm:ml-2 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl relative overflow-hidden ${operationLock ? "opacity-50 cursor-not-allowed" : ""}`}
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

        {/* Operations Bar */}
        {listType !== "tortoise-hare" && (
          <div className="flex flex-wrap items-center gap-2 mb-8 justify-center">
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value)}
              className="bg-[#23223a]/80 text-white rounded-lg px-3 py-2 border border-gray-600/50 focus:ring-2 focus:ring-purple-500"
            >
              <option value="insert">Insert</option>
              <option value="delete">Delete</option>
            </select>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="bg-[#23223a]/80 text-white rounded-lg px-3 py-2 border border-gray-600/50 focus:ring-2 focus:ring-purple-500"
            >
              <option value="start">at Start</option>
              <option value="end">at End</option>
              <option value="index">at Index</option>
            </select>
            {operation === "insert" && (
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Value"
                min={-99}
                max={999}
                className="bg-[#23223a]/80 text-white border border-gray-600/50 rounded-lg px-3 py-2 w-24 focus:ring-2 focus:ring-purple-500"
              />
            )}
            {position === "index" && (
              <input
                type="number"
                min={0}
                max={list.length - (operation === "delete" ? 1 : 0)}
                value={indexValue}
                onChange={(e) => setIndexValue(e.target.value)}
                placeholder="Index"
                className="bg-[#23223a]/80 text-white border border-gray-600/50 rounded-lg px-3 py-2 w-20 focus:ring-2 focus:ring-purple-500"
              />
            )}
            <button
              className={`bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl py-2 px-5 font-bold text-base cursor-pointer outline-none shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl ${operationLock ? "opacity-50 cursor-not-allowed" : ""}`}
              onClick={handleAction}
              disabled={operationLock}
            >
              {operation === "insert" ? "Insert" : "Delete"}
            </button>
          </div>
        )}

        {/* Tortoise & Hare Controls */}
        {listType === "tortoise-hare" && (
          <div className="mb-8">
            {/* Insert/Delete row for building the list */}
            <div className="flex flex-wrap items-center gap-2 mb-4 justify-center">
              <select
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                className="bg-[#23223a]/80 text-white rounded-lg px-3 py-2 border border-gray-600/50 focus:ring-2 focus:ring-purple-500 text-sm"
              >
                <option value="insert">Insert</option>
                <option value="delete">Delete</option>
              </select>
              <select
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="bg-[#23223a]/80 text-white rounded-lg px-3 py-2 border border-gray-600/50 focus:ring-2 focus:ring-purple-500 text-sm"
              >
                <option value="start">at Start</option>
                <option value="end">at End</option>
                <option value="index">at Index</option>
              </select>
              {operation === "insert" && (
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Value"
                  min={-99}
                  max={999}
                  className="bg-[#23223a]/80 text-white border border-gray-600/50 rounded-lg px-3 py-2 w-24 focus:ring-2 focus:ring-purple-500 text-sm"
                />
              )}
              {position === "index" && (
                <input
                  type="number"
                  min={0}
                  max={list.length - (operation === "delete" ? 1 : 0)}
                  value={indexValue}
                  onChange={(e) => setIndexValue(e.target.value)}
                  placeholder="Index"
                  className="bg-[#23223a]/80 text-white border border-gray-600/50 rounded-lg px-3 py-2 w-20 focus:ring-2 focus:ring-purple-500 text-sm"
                />
              )}
              <button
                className={`bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white rounded-xl py-2 px-4 font-bold text-sm cursor-pointer outline-none shadow-lg transition-all duration-300 hover:scale-105 ${operationLock ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={handleAction}
                disabled={operationLock}
              >
                {operation === "insert" ? "Insert" : "Delete"}
              </button>
            </div>

            {/* Cycle & simulation controls */}
            <div className="flex flex-wrap items-center gap-3 justify-center bg-[#181828]/60 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/30 max-w-3xl mx-auto">
              <div className="flex items-center gap-2">
                <label className="text-gray-300 text-sm font-medium">
                  Cycle to node:
                </label>
                <select
                  value={thCycleNode}
                  onChange={(e) => {
                    setThCycleNode(e.target.value);
                    resetThState();
                  }}
                  className="bg-[#23223a] text-white rounded-lg px-2 py-1.5 border border-gray-600/50 text-sm focus:ring-2 focus:ring-pink-500"
                  disabled={thRunning}
                >
                  <option value="none">None (no cycle)</option>
                  {list.map((_, i) => (
                    <option key={i} value={i}>
                      Node {i} (val: {list[i].value})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-gray-300 text-sm font-medium">
                  Speed:
                </label>
                <select
                  value={thSpeed}
                  onChange={(e) => setThSpeed(Number(e.target.value))}
                  className="bg-[#23223a] text-white rounded-lg px-2 py-1.5 border border-gray-600/50 text-sm focus:ring-2 focus:ring-purple-500"
                  disabled={thRunning}
                >
                  <option value={1500}>Slow</option>
                  <option value={800}>Normal</option>
                  <option value={400}>Fast</option>
                </select>
              </div>

              <div className="flex items-center gap-2 ml-2">
                {!thRunning && !thPaused && !thFinished && (
                  <button
                    onClick={handleThStart}
                    className="bg-gradient-to-b from-green-600 to-green-900 text-white rounded-xl py-2 px-4 font-bold text-sm cursor-pointer shadow-lg hover:scale-105 transition-all flex items-center gap-1.5"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Run
                  </button>
                )}
                {thRunning && (
                  <button
                    onClick={handleThPause}
                    className="bg-gradient-to-b from-yellow-600 to-yellow-900 text-white rounded-xl py-2 px-4 font-bold text-sm cursor-pointer shadow-lg hover:scale-105 transition-all flex items-center gap-1.5"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                    Pause
                  </button>
                )}
                {thPaused && !thFinished && (
                  <button
                    onClick={handleThResume}
                    className="bg-gradient-to-b from-green-600 to-green-900 text-white rounded-xl py-2 px-4 font-bold text-sm cursor-pointer shadow-lg hover:scale-105 transition-all flex items-center gap-1.5"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Resume
                  </button>
                )}
                {(!thRunning || thPaused) && !thFinished && (
                  <button
                    onClick={handleThStepOnce}
                    className="bg-gradient-to-b from-blue-600 to-blue-900 text-white rounded-xl py-2 px-4 font-bold text-sm cursor-pointer shadow-lg hover:scale-105 transition-all flex items-center gap-1.5"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                    </svg>
                    Step
                  </button>
                )}
                {(thPaused || thFinished || thRunning) && (
                  <button
                    onClick={handleThReset}
                    className="bg-gradient-to-b from-gray-600 to-gray-900 text-white rounded-xl py-2 px-4 font-bold text-sm cursor-pointer shadow-lg hover:scale-105 transition-all flex items-center gap-1.5"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 5V2L7 7l5 5V8c3.31 0 6 2.69 6 6 0 1.3-.42 2.5-1.13 3.47l1.46 1.46C20.07 17.09 21 15.15 21 13c0-4.42-3.58-8-8-8z" />
                    </svg>
                    Reset
                  </button>
                )}
              </div>

              {thStepCount > 0 && (
                <div className="text-gray-400 text-sm ml-2">
                  Steps:{" "}
                  <span className="text-white font-bold">{thStepCount}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="flex justify-center mt-2">
            <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm max-w-md text-center">
              {error}
            </div>
          </div>
        )}

        {/* Visualization + Side Panels */}
        {isFullscreen ? (
          <div className="relative mt-16">
            <div className="w-full">
              <Suspense fallback={<VisualizationSkeleton />}>
                <LinkedListVisualizationArea
                  data={list}
                  isFullscreen={isFullscreen}
                  onFullscreenChange={handleFullscreenChange}
                  onReset={handleReset}
                  history={history}
                  lastAction={lastAction}
                  deletingId={deletingId}
                  justDeleted={justDeleted}
                  listType={listType}
                  tortoiseIdx={tortoiseIdx}
                  hareIdx={hareIdx}
                  tortoiseMet={tortoiseMet}
                  cycleTargetIdx={computedCycleTargetIdx}
                />
              </Suspense>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-10 gap-4 mt-8">
            <div className="xl:col-span-7">
              <Suspense fallback={<VisualizationSkeleton />}>
                <LinkedListVisualizationArea
                  data={list}
                  isFullscreen={isFullscreen}
                  onFullscreenChange={handleFullscreenChange}
                  onReset={handleReset}
                  history={history}
                  lastAction={lastAction}
                  deletingId={deletingId}
                  justDeleted={justDeleted}
                  listType={listType}
                  tortoiseIdx={tortoiseIdx}
                  hareIdx={hareIdx}
                  tortoiseMet={tortoiseMet}
                  cycleTargetIdx={computedCycleTargetIdx}
                />
              </Suspense>
            </div>
            <div className="xl:col-span-3 space-y-5">
              <Suspense fallback={<PanelSkeleton height="340px" />}>
                <LinkedListExplanationPanel
                  history={history}
                  listType={listType}
                />
              </Suspense>
              <Suspense fallback={<PanelSkeleton height="400px" />}>
                <PseudoCodePanel
                  algorithm={{
                    id: getAlgorithmId(listType),
                    name: "Linked List",
                  }}
                  currentStep={currentStepData}
                />
              </Suspense>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
