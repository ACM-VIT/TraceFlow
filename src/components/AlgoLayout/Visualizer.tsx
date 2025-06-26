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

interface VisualizerState {
  array: number[];
  iteration: number;
  target: number;
  comparison: string;
  isPlaying: boolean;
}

interface VisualizerProps {
  state: VisualizerState;
  onPausePlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onArrayChange?: (newArray: number[]) => void;
  mobileView?: boolean;
}

const Visualizer: React.FC<VisualizerProps> = ({
  state,
  onPausePlay,
  onNext,
  onPrevious,
  isExpanded,
  onToggleExpand,
  mobileView = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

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

  return (
    <div
      ref={cardRef}
      className="cards border-mask relative group w-full h-full rounded-2xl p-[2px] overflow-hidden"
    >
      <div className="flex flex-col justify-between items-center gap-6 p-6 w-full h-full rounded-2xl bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] z-10 relative">
        <div className="flex justify-between items-center w-full">
          <div className="flex-1"></div>
          <h2 className="text-white text-xl font-bold text-center">
            Visualizer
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

        <div className="flex justify-center gap-2 w-full">
          <button
            onClick={onPrevious}
            className="p-1 pr-1.5 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-6 h-6 flex items-center justify-center"
          >
            <FontAwesomeIcon icon={faBackward} className="w-4 h-4" />
          </button>
          <button
            onClick={onPausePlay}
            className="p-1 pl-1.5 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-6 h-6 flex items-center justify-center"
          >
            <FontAwesomeIcon
              icon={state.isPlaying ? faPause : faPlay}
              className="w-4 h-4"
            />
          </button>
          <button
            onClick={onNext}
            className="p-1 pl-1.5 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-6 h-6 flex items-center justify-center"
          >
            <FontAwesomeIcon icon={faForward} className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-grow w-full">
          <div className="h-64 rounded flex items-center justify-center w-full">
            <p className="text-white font-semibold">
              Visualization: {state.array.join(", ")} (Iteration:{" "}
              {state.iteration})
            </p>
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
