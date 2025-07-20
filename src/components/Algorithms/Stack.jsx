import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import ArrayBox from '../Visualisation/Queue_box.jsx'; 

export default function StackVisualizationArea({ array, removingId, onReset, isFullscreen, onToggleFullscreen }) {
  const [displayArray, setDisplayArray] = useState(array);
  const itemRefs = useRef({});
  const cardRef = useRef(null);

  useEffect(() => {
    if (array.length !== displayArray.length || (array.length === 0 && displayArray.length > 0)) {
      setDisplayArray(array);
    }
  }, [array]);

  useEffect(() => {
    if (removingId !== null) {
      const el = itemRefs.current[removingId];
      if (!el) return;

      gsap.to(el, {
        opacity: 0,
        y: -30,
        scale: 0.8,
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          setDisplayArray((prev) => prev.filter((item) => item.id !== removingId));
        },
      });
    }
  }, [removingId]);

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
      className={`cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300 ${isFullscreen ? 'min-h-[85vh]' : 'h-full'}`}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
      
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
          <h2 className="text-white text-xl font-bold">Visualisation</h2>
          <div className="flex items-center gap-4">
            <button
              onClick={onReset}
              className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full hover:bg-gray-600/80 transition-all relative overflow-hidden group"
              title="Reset Stack"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <span className="relative z-10">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 5V2L7 7l5 5V8c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
                  </svg>
              </span>
            </button>
            <button
              onClick={onToggleFullscreen}
              className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              )}
            </button>
            <div className="flex gap-1">
              {[0, 1, 2].map((dot) => (
                <div
                  key={dot}
                  className={`w-2 h-2 rounded-full ${dot === 0 ? 'bg-gray-400' : 'bg-gray-600'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 flex flex-col justify-center items-center">
            {displayArray.length === 0 ? (
                 <div className="text-center text-gray-400"  style={{minHeight: '400px', display: 'flex', alignItems: 'center'}}>
                    <p className="text-lg italic">The stack is currently empty.</p>
                 </div>
            ) : (
                <div className="flex flex-col-reverse items-center justify-end w-full flex-1 space-y-3 space-y-reverse pb-4">
                    {displayArray.map((item, index) => {
                        const isTop = index === displayArray.length - 1;
                        return (
                        <div
                            key={item.id}
                            ref={(el) => (itemRefs.current[item.id] = el)}
                            className="relative flex flex-col items-center"
                        >
                            {isTop && (
                            <div className="absolute -top-6 text-purple-500 font-bold text-sm">Top</div>
                            )}
                            <ArrayBox value={item.value} />
                        </div>
                        );
                    })}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}