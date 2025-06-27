import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faPause,
  faForward,
  faBackward,
} from "@fortawesome/free-solid-svg-icons";

interface ControlButtonsProps {
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  isPlaying: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
}

const ControlButtons: React.FC<ControlButtonsProps> = ({
  onPlay,
  onPause,
  onNext,
  onPrevious,
  isPlaying,
  canGoBack,
  canGoForward,
}) => {
  return (
    <div className="flex gap-2">
      <button
        onClick={onPrevious}
        disabled={!canGoBack}
        className={`p-2 text-white rounded-full hover:bg-gray-600/80 transition-all backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center ${
          !canGoBack ? "opacity-50" : ""
        }`}
      >
        <FontAwesomeIcon icon={faBackward} className="w-4 h-4" />
      </button>
      <button
        onClick={isPlaying ? onPause : onPlay}
        className="p-2 text-white rounded-full hover:bg-gray-600/80 transition-all backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center"
      >
        <FontAwesomeIcon
          icon={isPlaying ? faPause : faPlay}
          className="w-4 h-4"
        />
      </button>
      <button
        onClick={onNext}
        disabled={!canGoForward}
        className={`p-2 text-white rounded-full hover:bg-gray-600/80 transition-all backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center ${
          !canGoForward ? "opacity-50" : ""
        }`}
      >
        <FontAwesomeIcon icon={faForward} className="w-4 h-4" />
      </button>
    </div>
  );
};

export default ControlButtons;
