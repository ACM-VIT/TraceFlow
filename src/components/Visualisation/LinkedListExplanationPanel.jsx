import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";

const explanations = {
  singly: {
    title: "Singly Linked List",
    explanation:
      "A singly linked list is a linear data structure where each node contains a value and a pointer to the next node. Traversal is only possible in one direction — from head to tail. The last node points to null.",
    timeComplexity: "O(1) insert/delete at head, O(n) at index/tail",
    spaceComplexity: "O(n)",
    steps: [
      "Insert at start: Create node, point it to head, update head",
      "Insert at end: Traverse to tail, link new node",
      "Insert at index: Traverse to (index-1), splice in new node",
      "Delete at start: Move head to head.next",
      "Delete at end: Traverse to second-last, set next to null",
      "Delete at index: Traverse to (index-1), skip target node",
    ],
  },
  doubly: {
    title: "Doubly Linked List",
    explanation:
      "A doubly linked list extends the singly linked list by adding a previous pointer to each node, allowing traversal in both directions. Each node has: value, next pointer, and prev pointer.",
    timeComplexity: "O(1) insert/delete at head or tail, O(n) at index",
    spaceComplexity: "O(n) — extra pointer per node",
    steps: [
      "Each node stores: data, next pointer, prev pointer",
      "Insert: Update both next and prev pointers of adjacent nodes",
      "Delete: Bypass node by linking prev.next and next.prev",
      "Advantage: O(1) deletion if node reference is known",
      "Advantage: Reverse traversal without extra pass",
      "Trade-off: Extra memory for the prev pointer",
    ],
  },
  circular: {
    title: "Circular Linked List",
    explanation:
      "A circular linked list is a variation where the last node points back to the first node instead of null, forming a closed loop. This is useful for round-robin scheduling, circular buffers, and repeated traversal.",
    timeComplexity: "O(1) insert at head/tail, O(n) at index",
    spaceComplexity: "O(n)",
    steps: [
      "Tail node's next points to head (no null terminator)",
      "Insert at head: New node points to old head, tail points to new head",
      "Insert at tail: New node points to head, old tail points to new node",
      "Delete: Update pointers to bypass the target node",
      "Traversal: Stop when you reach the starting node again",
      "Use case: Round-robin scheduling, circular buffers",
    ],
  },
  "tortoise-hare": {
    title: "Floyd's Cycle Detection",
    explanation:
      "The Tortoise and Hare algorithm (Floyd's Cycle Detection) uses two pointers moving at different speeds to detect cycles in a linked list. The tortoise moves 1 step at a time, the hare moves 2 steps. If a cycle exists, they will meet.",
    timeComplexity: "O(n) — at most 2 full traversals",
    spaceComplexity: "O(1) — only two pointers",
    steps: [
      "1. Initialize tortoise and hare at head",
      "2. Tortoise moves 1 step: tortoise = tortoise.next",
      "3. Hare moves 2 steps: hare = hare.next.next",
      "4. If hare reaches null → no cycle exists",
      "5. If tortoise === hare → cycle detected!",
      "6. To find cycle start: reset one pointer to head, move both by 1",
    ],
  },
};

export default function LinkedListExplanationPanel({
  history = [],
  listType = "singly",
}) {
  const [isMinimized, setIsMinimized] = useState(false);
  const cardRef = useRef(null);

  const explanation = explanations[listType] || explanations.singly;

  useEffect(() => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    let angle = 135;
    let tween;
    const mouseEnter = () => {
      tween = gsap.to(
        {},
        {
          duration: 0.03,
          repeat: -1,
          onRepeat: () => {
            angle += 2;
            card.style.setProperty("--angle", `${angle % 360}deg`);
          },
        },
      );
    };
    const mouseLeave = () => {
      if (tween) tween.kill();
      gsap.to(
        {},
        {
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            angle = gsap.utils.interpolate(angle, 135, 0.1);
            card.style.setProperty("--angle", `${angle % 360}deg`);
          },
        },
      );
    };
    card.addEventListener("mouseenter", mouseEnter);
    card.addEventListener("mouseleave", mouseLeave);
    return () => {
      if (tween) tween.kill();
      card.removeEventListener("mouseenter", mouseEnter);
      card.removeEventListener("mouseleave", mouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="h-[340px] cards border-mask scrollbar-hide relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ height: isMinimized ? "70px" : "340px" }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
          <h2 className="text-white text-lg font-bold">Explanation</h2>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
              title={isMinimized ? "Maximize" : "Minimize"}
            >
              {isMinimized ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              )}
            </button>
            <div className="flex gap-1">
              {[0, 1, 2].map((dot) => (
                <div
                  key={dot}
                  className={`w-2 h-2 rounded-full ${dot === 1 ? "bg-gray-400" : "bg-gray-600"}`}
                />
              ))}
            </div>
          </div>
        </div>
        {!isMinimized && (
          <div className="flex-1 flex flex-col min-h-0 overflow-y-auto scrollbar-hide p-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-white font-semibold text-lg">
                {explanation.title}
              </div>
              {listType === "tortoise-hare" && (
                <span className="text-xs bg-pink-500/20 text-pink-300 border border-pink-500/30 rounded-full px-2 py-0.5">
                  Algorithm
                </span>
              )}
              {listType === "doubly" && (
                <span className="text-xs bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full px-2 py-0.5">
                  Bidirectional
                </span>
              )}
              {listType === "circular" && (
                <span className="text-xs bg-pink-500/20 text-pink-300 border border-pink-500/30 rounded-full px-2 py-0.5">
                  Cyclic
                </span>
              )}
            </div>
            <div className="text-white text-sm mb-3 leading-relaxed">
              {explanation.explanation}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-2">
                <p className="text-gray-400 text-xs">Time Complexity</p>
                <p className="text-white font-mono text-xs">
                  {explanation.timeComplexity}
                </p>
              </div>
              <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-2">
                <p className="text-gray-400 text-xs">Space Complexity</p>
                <p className="text-white font-mono text-xs">
                  {explanation.spaceComplexity}
                </p>
              </div>
            </div>
            {explanation.steps && explanation.steps.length > 0 && (
              <div className="mb-2">
                <div className="text-gray-400 text-xs mb-1.5 font-medium">
                  {listType === "tortoise-hare"
                    ? "Algorithm Steps"
                    : "Key Operations"}
                </div>
                <ul className="space-y-1">
                  {explanation.steps.map((step, i) => (
                    <li
                      key={i}
                      className="text-xs text-gray-300 flex items-start gap-1.5"
                    >
                      <span className="text-purple-400 mt-0.5 flex-shrink-0">
                        {listType === "tortoise-hare" ? "" : "•"}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {history && history.length > 0 && (
              <div className="mt-2 px-0 pb-0 pt-2 w-full flex flex-col items-center border-t border-gray-700/40 bg-gray-900/10">
                <div className="text-gray-400 text-xs mb-1 font-medium">
                  Operation History
                </div>
                <ul className="w-full max-w-lg space-y-1">
                  {history.map((h, i) => (
                    <li
                      key={i}
                      className={`rounded px-3 py-1 text-xs ${
                        h.includes("Cycle Detected")
                          ? "bg-yellow-700/30 text-yellow-200 border border-yellow-500/20"
                          : h.includes("No cycle")
                            ? "bg-blue-700/30 text-blue-200 border border-blue-500/20"
                            : "bg-gray-700/30 text-gray-200"
                      }`}
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
