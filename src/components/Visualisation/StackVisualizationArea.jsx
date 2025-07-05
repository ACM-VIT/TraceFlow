import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import ArrayBox from './ArrayBox';

/**
 * A minimal visualisation panel for stack push / pop operations that mirrors the same
 * layout and controls used by `VisualizationArea`.  It purposefully does NOT alter or
 * depend on the existing `VisualizationArea.jsx` logic so that the array code remains
 * untouched.
 */
export default function StackVisualizationArea({
  stack = [],
  operation,           // object from StackOptions { id: 'push' | 'pop', name, description }
  inputValue = '',     // value entered for push
  capacity = null,
  isPlaying,
  onPlayStateChange,   // (bool) -> void
  onStepChange,        // (data) -> void  (optional, kept for symmetry)
  onFullscreenChange,  // (bool) -> void  (optional, kept for symmetry)
  isFullscreen
}) {
  const [localStack, setLocalStack] = useState(stack);
  const [overflow, setOverflow] = useState(false);
  const [underflow, setUnderflow] = useState(false);
  const [animationTL, setAnimationTL] = useState(null);
  // sync external stack resets
  useEffect(() => {
    setLocalStack(stack);
    // Only clear overflow if stack size is below capacity or stack was reset
    if (capacity === null || stack.length < capacity) {
      setOverflow(false);
    }
    if (stack.length > 0) {
      setUnderflow(false);
    }
  }, [stack, capacity]);
  const cardRef = useRef(null);
  // Animated border on hover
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
          card.style.setProperty('--angle', `${angle % 360}deg`);
        },
      });
    };
    const mouseLeave = () => {
      if (tween) tween.kill();
      gsap.to({}, {
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: () => {
          angle = gsap.utils.interpolate(angle, 135, 0.1);
          card.style.setProperty('--angle', `${angle % 360}deg`);
        },
      });
    };
    card.addEventListener('mouseenter', mouseEnter);
    card.addEventListener('mouseleave', mouseLeave);
    return () => {
      card.removeEventListener('mouseenter', mouseEnter);
      card.removeEventListener('mouseleave', mouseLeave);
      if (tween) tween.kill();
    };
  }, []);

  // keep local stack in sync with prop changes (e.g. fresh generate)
  useEffect(() => {
    setLocalStack(stack);
  }, [stack]);

  // respond to play toggle
  useEffect(() => {
    if (!isPlaying) return;
    if (!operation) {
      if (onPlayStateChange) onPlayStateChange(false);
      return;
    }

    // simple GSAP timeline for push/pop
    const tl = gsap.timeline({ onComplete: handleComplete });
    if (operation.id === 'push') {
      // capacity check
      if (capacity && localStack.length >= capacity) {
        setOverflow(true);
        if (onStepChange) onStepChange({ array: [...localStack], description: 'Overflow' });
        if (onPlayStateChange) onPlayStateChange(false);
        return;
      } else {
        setOverflow(false);
      }
      const value = Number(inputValue);
      if (Number.isNaN(value)) {
        if (onPlayStateChange) onPlayStateChange(false);
        return;
      }
      // Step 1 – highlight top (if any)
      if (localStack.length) highlightTop(tl);
      // Step 2 – append new value visually from bottom → top
      tl.addLabel('insert');
      tl.call(() => {
        setLocalStack(prev => [...prev, value]);
        if (onStepChange) onStepChange({ array: [...localStack, value], description: 'Pushed ' + value });
      });
      tl.fromTo(`.stack-box-${localStack.length}`, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
    }
    else if (operation.id === 'pop') {
      if (!localStack.length) {
        setUnderflow(true);
        if (onStepChange) onStepChange({ array: [...localStack], description: 'Underflow' });
        if (onPlayStateChange) onPlayStateChange(false);
        return;
      }
      highlightTop(tl);
      const popped = localStack[localStack.length - 1];
      tl.to(`.stack-box-${localStack.length - 1}`, { y: -30, opacity: 0, duration: 0.4 });
      tl.call(() => {
        setLocalStack(prev => prev.slice(0, -1));
        if (onStepChange) onStepChange({ array: localStack.slice(0, -1), description: 'Popped ' + popped });
      });
    }

    setAnimationTL(tl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  const highlightTop = (tl) => {
    tl.to(`.stack-box-${localStack.length - 1}`, { scale: 1.1, duration: 0.2, yoyo: true, repeat: 1 });
  };

  const handleComplete = () => {
    if (onPlayStateChange) onPlayStateChange(false);
    setAnimationTL(null);
  };

  // Play / Pause button similar to VisualizationArea
  const togglePlay = () => {
    if (onPlayStateChange) onPlayStateChange(!isPlaying);
  };

  const getMinHeight = () => {
    if (isFullscreen) {
      return '85vh';
    }
    return '700px';
  };

  return (
    <div
      ref={cardRef}
      className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ minHeight: getMinHeight() }}
    >
      
      {/* Gradient overlay */}
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>

      {/* Main content container */}
      <div className="relative z-10 h-full flex flex-col p-4">
      {/* Controls */}
      <div className="flex justify-between items-center mb-4 gap-2">
        {localStack.length > 0 && (
          <span className="text-gray-300 text-sm sm:text-base font-medium">Top: {localStack[localStack.length - 1]}</span>
        )}
        {onFullscreenChange && (
          <button
            onClick={() => onFullscreenChange(!isFullscreen)}
            className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
          >
            {isFullscreen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
            )}
          </button>
        )}
      </div>

      {overflow && (
        <p className="text-red-500 font-semibold text-lg text-center mb-2">Overflow!</p>
      )}
      {underflow && (
        <p className="text-red-500 font-semibold text-lg text-center mb-2">Underflow!</p>
      )}

      {/* Stack visualisation */}
      <div className="flex-1 flex flex-col items-center justify-end gap-2 py-4">

        
        {localStack.length === 0 && !overflow && !underflow && (
          <p className="text-gray-500">Stack is empty</p>
        )}
        {localStack.map((val, idx) => {
          const index = idx; // 0..n-1 bottom to top – we want class per index
          return (
            <div key={index} className={`relative flex items-center`}>
              {index === localStack.length - 1 && (
                <svg
                  className="w-5 h-5 text-yellow-400 animate-bounce mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17l5-5m0 0l-5-5m5 5H6" />
                </svg>
              )}
              <div className={`stack-box-${index}`}> <ArrayBox value={val} index={index} prefix="" vertical /> </div>
            </div>
          );
        }).reverse() /* reverse so last element renders at bottom of flex-col stacking */ }
      </div>
          </div>
    </div>
  );
}
