import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

export default function LinkedListVisualizationArea({ data = [], isFullscreen, onFullscreenChange, onReset, history = [], lastAction, deletingId, justDeleted }) {
  const nodeRefs = useRef({});
  const arrowRefs = useRef({});
  const [highlightedInsertId, setHighlightedInsertId] = useState(null);
  const [highlightedDeleteId, setHighlightedDeleteId] = useState(null);

  useEffect(() => {
    if (!lastAction) return;
    if (lastAction.type === 'insert') {
      const { id } = lastAction;
      setHighlightedInsertId(id);
      setTimeout(() => setHighlightedInsertId(null), 900);
      const node = nodeRefs.current[id];
      let arrowToAnimate = null;
      const idx = data.findIndex(n => n.id === id);
      if (idx === 0) arrowToAnimate = arrowRefs.current[data[0]?.id];
      else if (idx === data.length - 1) arrowToAnimate = arrowRefs.current[data[idx - 1]?.id];
      else arrowToAnimate = arrowRefs.current[data[idx]?.id];
      if (node) {
        gsap.fromTo(node, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.7)' });
      }
      if (arrowToAnimate) {
        gsap.fromTo(arrowToAnimate, { opacity: 0, y: 100 }, { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.7)', delay: 0.08 });
      }
    } else if (lastAction.type === 'delete') {
      const { id } = lastAction;
      setHighlightedDeleteId(id);
      setTimeout(() => setHighlightedDeleteId(null), 700);
      const node = nodeRefs.current[id];
      let arrowToAnimate = null;
      const idx = data.findIndex(n => n.id === id);
      if (idx === 0) arrowToAnimate = arrowRefs.current[data[0]?.id];
      else if (idx === data.length - 1) arrowToAnimate = arrowRefs.current[data[idx - 1]?.id];
      else arrowToAnimate = arrowRefs.current[data[idx]?.id];
      if (node) {
        gsap.to(node, { opacity: 0, scale: 0.7, duration: 0.7, ease: 'power1.in' });
      }
      if (arrowToAnimate) {
        gsap.to(arrowToAnimate, { opacity: 0, scale: 0.7, duration: 0.7, ease: 'power1.in' });
      }
    }
  }, [data, lastAction]);

  function getNodeHighlight(nodeId) {
    if (highlightedInsertId === nodeId) {
      return 'bg-green-600 border-green-400';
    }
    if (highlightedDeleteId === nodeId) {
      return 'bg-red-600 border-red-400';
    }
    return 'bg-[#212237] border-[#746EE533]';
  }

  const getMinHeight = () => {
    if (isFullscreen) {
      return '85vh';
    }
    return '700px';
  };
  return (
    <div
      className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ minHeight: getMinHeight() }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
          <h2 className="text-white text-xl font-bold">Visualisation</h2>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onFullscreenChange && onFullscreenChange(!isFullscreen)}
              className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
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
            <button
              onClick={onReset}
              className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full hover:bg-gray-600/80 transition-all relative overflow-hidden group ml-2"
              title="Reset Linked List"
              style={{ lineHeight: 0, width: 40, height: 40 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <span className="relative z-10 right-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 5V2L7 7l5 5V8c3.31 0 6 2.69 6 6 0 1.3-.42 2.5-1.13 3.47l1.46 1.46C20.07 17.09 21 15.15 21 13c0-4.42-3.58-8-8-8z" />
                </svg>
              </span>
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
        <div className="flex-1 p-6 flex flex-col justify-center">
          <div className="flex justify-center gap-2 flex-wrap items-end relative">
            {data.length === 0 ? (
              <span className="text-gray-400 text-lg">No elements</span>
            ) : (
              <>
                {data.map((node, idx) => (
                  <React.Fragment key={node.id}>
                    <div
                      className="flex flex-col items-center w-20 font-[Poppins]"
                      ref={el => (nodeRefs.current[node.id] = el)}
                    >
                      <div className="mb-2 text-white font-semibold text-sm">i={idx}</div>
                      <div
                        className={`w-[72px] h-[72px] rounded-[20%] flex items-center justify-center font-bold text-2xl border transition-all duration-300 text-white ${getNodeHighlight(node.id)}`}
                      >
                        {node.value}
                      </div>
                    </div>
                    {idx < data.length - 1 && (
                      <span
                        className="text-3xl text-gray-300 mx-1 mb-6 transition-all duration-300"
                        ref={el => (arrowRefs.current[node.id] = el)}
                      >
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
                {/* Always show the final arrow and null box */}
                <span className="text-3xl text-gray-300 mx-1 mb-6 transition-all duration-300">→</span>
                <div className="flex flex-col items-center w-20 font-[Poppins] ml-2">
                  <div className="mb-2 text-transparent font-semibold text-sm select-none">i=null</div>
                  <div
                    className={
                      `w-[72px] h-[72px] rounded-[20%] flex items-center justify-center \
                      font-bold text-2xl border transition-all duration-300 \
                      bg-[#212237] text-gray-400 border-[#746EE533]`
                    }
                  >
                    null
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 