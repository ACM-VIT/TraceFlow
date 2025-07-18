import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const explanation = {
  title: 'Linked List',
  explanation: 'A linked list is a linear data structure where each element (node) contains a value and a reference (link) to the next node. It allows efficient insertion and deletion at both ends and at any index.',
  timeComplexity: 'O(1) for insertion/deletion at start/end, O(n) at index',
  spaceComplexity: 'O(n)',
  steps: [
    'Insert at start: Add new node before head',
    'Insert at end: Add new node after tail',
    'Insert at index: Traverse to index, insert node',
    'Delete at start: Remove head node',
    'Delete at end: Remove tail node',
    'Delete at index: Traverse to index, remove node'
  ]
};

export default function LinkedListExplanationPanel({ history = [] }) {
  const [isMinimized, setIsMinimized] = useState(false);
  const cardRef = useRef(null);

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

  return (
    <div
      ref={cardRef}
      className="h-[340px] cards border-mask scrollbar-hide relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ height: isMinimized ? '70px' : '340px' }}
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
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              )}
            </button>
            <div className="flex gap-1">
              {[0, 1, 2].map((dot) => (
                <div
                  key={dot}
                  className={`w-2 h-2 rounded-full ${dot === 1 ? 'bg-gray-400' : 'bg-gray-600'}`}
                />
              ))}
            </div>
          </div>
        </div>
        {!isMinimized && (
          <div className="flex-1 flex flex-col min-h-0 overflow-y-auto scrollbar-hide p-6">
            <div className="text-white font-semibold text-lg mb-2">{explanation.title}</div>
            <div className="text-white text-sm mb-2">{explanation.explanation}</div>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-2">
                <p className="text-gray-400 text-xs">Time Complexity</p>
                <p className="text-white font-mono text-xs">{explanation.timeComplexity}</p>
              </div>
              <div className="bg-gray-500/30 backdrop-blur-sm rounded-lg p-2">
                <p className="text-gray-400 text-xs">Space Complexity</p>
                <p className="text-white font-mono text-xs">{explanation.spaceComplexity}</p>
              </div>
            </div>
            {history && history.length > 0 && (
              <div className="mt-2 px-0 pb-0 pt-1 w-full flex flex-col items-center border-t border-gray-700/40 bg-gray-900/10">
                <div className="text-gray-400 text-xs mb-1">Operation History</div>
                <ul className="w-full max-w-lg space-y-1">
                  {history.map((h, i) => (
                    <li key={i} className="bg-gray-700/30 rounded px-3 py-1 text-xs text-gray-200">{h}</li>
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