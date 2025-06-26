import { useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faPause,
  faForward,
  faBackward,
  faExpand,
  faCompress,
} from "@fortawesome/free-solid-svg-icons";
import gsap from "gsap";
import type { AlgorithmState } from "./types";

interface VisualizerComponentProps {
  state: AlgorithmState;
  onPausePlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onArrayChange?: (newArray: number[]) => void;
  mobileView?: boolean;
}

const Visualizer: React.FC<VisualizerComponentProps> = ({
  state,
  onPausePlay,
  onNext,
  onPrevious,
  isExpanded,
  onToggleExpand,
  onArrayChange,
  mobileView = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const maxValue = Math.max(...state.array, 1);

  useEffect(() => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    let angle: number = 135;
    let tween: gsap.core.Tween | undefined;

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
        }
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
        }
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

  const getBarColor = (index: number): string => {
    if (state.swapping && state.comparing.includes(index)) {
      return "bg-yellow-500";
    }
    if (state.comparing.includes(index)) {
      return "bg-pink-500";
    }
    if (state.sortedIndices.includes(index)) {
      return "bg-green-500";
    }
    if (index === state.currentI) {
      return "bg-blue-500";
    }
    return "bg-gray-500";
  };

  const handleRandomize = (): void => {
    const newArray = Array.from(
      { length: 8 },
      () => Math.floor(Math.random() * 20) + 1
    );
    if (onArrayChange) {
      onArrayChange(newArray);
    }
  };

  return (
    <div
      ref={cardRef}
      className="cards border-mask relative group w-full h-full rounded-2xl p-[2px] overflow-hidden"
    >
      <div className="flex flex-col justify-between items-center gap-6 p-6 w-full h-full rounded-2xl bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] z-10 relative">
        <div className="flex justify-between items-center w-full">
          <div className="flex-1">
            <button
              onClick={handleRandomize}
              className="px-3 py-1 text-sm text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 flex items-center justify-center"
            >
              Randomize
            </button>
          </div>
          <h2 className="text-white text-xl font-bold text-center">
            Insertion Sort Visualizer
          </h2>
          <div className="flex-1 flex justify-end">
            <button
              onClick={onToggleExpand}
              className="p-1 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-6 h-6 flex items-center justify-center"
            >
              <FontAwesomeIcon
                icon={isExpanded ? faCompress : faExpand}
                className="w-4 h-4"
              />
            </button>
          </div>
        </div>

        <div className="flex justify-center gap-4 w-full items-center">
          <div className="flex gap-2">
            <button
              onClick={onPrevious}
              disabled={!state.comparisons && !state.swaps}
              className={`p-2 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center ${
                !state.comparisons && !state.swaps ? "opacity-50" : ""
              }`}
            >
              <FontAwesomeIcon icon={faBackward} className="w-4 h-4" />
            </button>
            <button
              onClick={onPausePlay}
              className="p-2 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center"
            >
              <FontAwesomeIcon
                icon={state.isPlaying ? faPause : faPlay}
                className="w-4 h-4"
              />
            </button>
            <button
              onClick={onNext}
              disabled={state.sortedIndices.length === state.array.length}
              className={`p-2 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center ${
                state.sortedIndices.length === state.array.length
                  ? "opacity-50"
                  : ""
              }`}
            >
              <FontAwesomeIcon icon={faForward} className="w-4 h-4" />
            </button>
          </div>

          <div className="flex gap-4 text-white text-sm">
            <div className="bg-gray-500/30 px-3 py-1 rounded-full">
              Comparisons: {state.comparisons}
            </div>
            <div className="bg-gray-500/30 px-3 py-1 rounded-full">
              Swaps: {state.swaps}
            </div>
          </div>
        </div>

        <div className="flex-grow w-full">
          <div className="h-64 flex items-end justify-center gap-2 w-full px-4">
            {state.array.map((value: number, index: number) => (
              <div
                key={index}
                className={`flex flex-col items-center transition-all duration-300 ease-in-out ${
                  mobileView ? "w-6" : "w-10"
                }`}
              >
                <div
                  className={`${getBarColor(
                    index
                  )} w-full rounded-t transition-all duration-300 ease-in-out flex items-center justify-center text-white text-lg`}
                  style={{
                    height: `${(value / maxValue) * 80}%`,
                    minHeight: "40px",
                  }}
                >
                  {value}
                </div>
                <div className="text-white text-xs mt-1">{index}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4 text-white text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-pink-500 rounded mr-2"></div>
            Comparing
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
            Swapping
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
            Sorted
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
            Current
          </div>
        </div>
      </div>
      <style>{`
        .cards {
          --angle: 135deg;
          position: relative;
        }
        
        .border-mask::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 1rem;
          padding: 2px;
          background: linear-gradient(var(--angle, 135deg), rgba(36, 35, 55, 0.5), #6E5FCB, #232234);
          -webkit-mask: 
            linear-gradient(#fff 0 0) content-box, 
            linear-gradient(#fff 0 0);
          mask: 
            linear-gradient(#fff 0 0) content-box, 
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          z-index: 0;
        }
      `}</style>
    </div>
  );
};

export default Visualizer;
