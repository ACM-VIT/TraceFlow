import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const pseudoCode = [
  'Insert at index:',
  '  if index == 0:',
  '    newNode.next = head',
  '    head = newNode',
  '  else:',
  '    traverse to (index-1)th node',
  '    newNode.next = prev.next',
  '    prev.next = newNode',
  '',
  'Delete at index:',
  '  if index == 0:',
  '    head = head.next',
  '  else:',
  '    traverse to (index-1)th node',
  '    prev.next = prev.next.next',
];

export default function LinkedListPseudoCodePanel() {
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
      className="h-[340px] cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ height: isMinimized ? '70px' : '340px' }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
          <h2 className="text-white text-lg font-bold">Pseudo Code</h2>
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
                  className={`w-2 h-2 rounded-full ${dot === 2 ? 'bg-gray-400' : 'bg-gray-600'}`}
                />
              ))}
            </div>
          </div>
        </div>
        {!isMinimized && (
          <div className="flex-1 p-4 scrollbar-hide overflow-y-auto">
            <pre className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 font-mono text-xs h-full whitespace-pre-wrap break-words scrollbar-hide overflow-x-auto">
              {pseudoCode.map((line, i) => (
                <div key={i} className="text-gray-300">{line}</div>
              ))}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
} 