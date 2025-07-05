import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import ArrayBox from './ArrayBox';

/**
 * A very first-pass visualiser for expression conversion / evaluation.
 * It simply iterates through the provided steps and animates stack changes.
 * The animation logic mirrors StackVisualizationArea but with tokens (strings).
 */
export default function ExpressionVisualizationArea({ steps = [], onStepChange, isPlaying, onPlayStateChange, stepDuration = 2 }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [stackSnapshot, setStackSnapshot] = useState([]);
  const [description, setDescription] = useState('');

  // Reset when new steps array supplied
  useEffect(() => {
    setCurrentIdx(0);
    setStackSnapshot([]);
    setDescription('');
  }, [steps]);

  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;
    if (currentIdx >= steps.length) {
      if (onPlayStateChange) onPlayStateChange(false);
      return;
    }

    const step = steps[currentIdx];
    const tl = gsap.timeline({ onComplete: () => setCurrentIdx(i => i + 1) });

    // Wait visibly for stepDuration seconds per step
    tl.to({}, { duration: stepDuration });

    setStackSnapshot(step.stack);
    setDescription(step.description);
    if (onStepChange) onStepChange(step);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, currentIdx, stepDuration]);

  return (
    <div className="backdrop-blur-sm bg-[#1a1a2e]/60 border border-gray-700/50 rounded-xl p-4 shadow-lg flex flex-col items-center gap-3">
      <h3 className="text-lg font-semibold text-white mb-2">Expression Stack</h3>
      <div className="flex flex-col items-center justify-end gap-2 min-h-[180px] w-full">
        {stackSnapshot.length === 0 && <p className="text-gray-500">Stack is empty</p>}
        {[...stackSnapshot].reverse().filter(Boolean).map((tok, idx) => (
          <div key={idx} className="min-w-[64px] max-w-[160px] break-words bg-[#23223a]/80 text-white border border-gray-600/50 rounded-xl py-2 px-4 text-base font-semibold text-center shadow-md">
            {tok}
          </div>
        ))}
      </div>
      {description && (
        <p className="mt-3 text-center text-purple-300 text-sm max-w-xs break-words">{description}</p>
      )}
    </div>
  );
}
