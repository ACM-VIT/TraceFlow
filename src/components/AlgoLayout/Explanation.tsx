import { useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompress, faExpand } from "@fortawesome/free-solid-svg-icons";
import gsap from "gsap";
import type { AlgorithmState } from "./types";

interface ExplanationProps {
  state: AlgorithmState;
  isMinimized: boolean;
  onToggleMinimize: () => void;
  isOtherMinimized: boolean;
  isVisualizerExpanded: boolean;
}

const Explanation: React.FC<ExplanationProps> = ({
  state,
  isMinimized,
  onToggleMinimize,
  isOtherMinimized,
  isVisualizerExpanded,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current || isMinimized) return;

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
  }, [isMinimized]);

  const getStatus = () => {
    if (state.swapping) return "Swapping elements";
    if (state.comparing.length > 0) return "Comparing elements";
    if (state.sortedIndices.length === state.array.length) return "Completed";
    if (state.currentI >= 0) return "Inserting element";
    return "Ready";
  };

  return (
    <div
      className={`relative ${
        isOtherMinimized ? "flex-1" : isMinimized ? "flex-none h-0" : "flex-1"
      } transition-all duration-300`}
    >
      {!isMinimized ? (
        <div
          ref={cardRef}
          className="cards border-mask relative group w-full h-full rounded-2xl p-[2px] overflow-hidden"
        >
          <div className="flex flex-col justify-between gap-4 p-6 w-full h-full rounded-2xl bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] z-10 relative">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-white">Explanation</h2>
              <button
                onClick={onToggleMinimize}
                className="p-1 text-white rounded-full hover:bg-gray-500/80 transition-all backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center"
              >
                <FontAwesomeIcon icon={faCompress} className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-grow grid grid-cols-1 gap-4">
              <div className="bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
                Array - [{state.array.join(", ")}]
              </div>
              <div className="bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
                Current Index - {state.currentI >= 0 ? state.currentI : "N/A"}
              </div>
              <div className="bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
                Comparisons - {state.comparisons}
              </div>
              <div className="bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
                Swaps - {state.swaps}
              </div>
              <div className="bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
                Status - {getStatus()}
              </div>
              <div className="bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
                Sorted Elements - {state.sortedIndices.length}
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
      ) : (
        <button
          onClick={onToggleMinimize}
          className={`absolute right-0 top-1/2 -translate-y-1/2 p-1 text-white rounded-l-full z-10 hover:bg-gray-500/80 transition-all backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center ${
            isVisualizerExpanded ? "block" : ""
          }`}
        >
          <FontAwesomeIcon icon={faExpand} className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default Explanation;
