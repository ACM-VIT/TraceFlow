import React, { useEffect, useMemo } from 'react';
import gsap from 'gsap';
import ArrayBox from '../algo-layout/ArrayBox';

const BinarySearch = ({ array, searchElement, isPlaying }) => {
  const sorted = useMemo(() => [...array].sort((a, b) => a - b), [array]);

  useEffect(() => {
    if (!isPlaying || sorted.length === 0 || isNaN(searchElement)) return;

    const timeline = gsap.timeline();
    let low = 0;
    let high = sorted.length - 1;
    let found = false;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);

      // Step 1: Highlight low, mid, high
      timeline.to(`#vis-box-${low}`, {
        backgroundColor: '#fbbf24', // amber for low
        borderColor: '#f59e0b',
        duration: 0.4,
      });
      timeline.to(`#vis-box-${mid}`, {
        backgroundColor: '#60a5fa', // blue for mid
        borderColor: '#3b82f6',
        duration: 0.4,
      });
      timeline.to(`#vis-box-${high}`, {
        backgroundColor: '#f87171', // red for high
        borderColor: '#ef4444',
        duration: 0.4,
      });

      // Step 2: Check for match
      if (sorted[mid] === searchElement) {
        timeline.to(`#vis-box-${mid}`, {
          backgroundColor: '#22c55e', // green for match
          borderColor: '#15803d',
          duration: 0.5,
        });
        found = true;
        break;
      }

      // Step 3: Reset mid color back if not matched
      timeline.to(`#vis-box-${mid}`, {
        backgroundColor: '#2e2e3e',
        borderColor: '#ffffff',
        duration: 0.3,
      });

      // Step 4: Move left or right
      if (sorted[mid] < searchElement) {
        // Fade out left half
        for (let i = low; i <= mid; i++) {
          timeline.to(`#vis-box-${i}`, {
            opacity: 0.3,
            duration: 0.2,
          });
        }
        low = mid + 1;
      } else {
        // Fade out right half
        for (let i = mid; i <= high; i++) {
          timeline.to(`#vis-box-${i}`, {
            opacity: 0.3,
            duration: 0.2,
          });
        }
        high = mid - 1;
      }
    }

    return () => timeline.kill();
  }, [isPlaying, sorted, searchElement]);

  return (
    <div className="flex justify-center flex-wrap gap-2 mt-4">
      {sorted.map((val, i) => (
        <ArrayBox key={i} value={val} index={i} prefix="vis-box" />
      ))}
    </div>
  );
};

export default BinarySearch;
