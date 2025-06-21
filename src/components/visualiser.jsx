import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faForward, faBackward, faExpand, faCompress } from '@fortawesome/free-solid-svg-icons';

const Visualizer = ({ state, onPausePlay, onNext, onPrevious, isExpanded, onToggleExpand }) => {
  return (
    <div className="relative p-4 h-full backdrop-blur-sm rounded-lg">
      {/* Gradient border (requires complex CSS so kept as inline style) */}
      <div
        className="absolute inset-0 rounded-lg"
        style={{
          content: '""',
          borderRadius: '12px',
          border: '2px solid transparent',
          background: 'linear-gradient(140deg, #a855f7, #000000, #a855f7) border-box',
          WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
          mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'destination-out',
          maskComposite: 'exclude',
          pointerEvents: 'none'
        }}
      />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex-1"></div>
          <h2 className="text-white text-xl font-bold text-center">
            Visualizer
          </h2>
          <div className="flex-1 flex justify-end">
            <button
              onClick={onToggleExpand}
              className="p-1 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-6 h-6 flex items-center justify-center"
            >
              <FontAwesomeIcon icon={isExpanded ? faCompress : faExpand} className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Control buttons */}
        <div className="flex justify-center gap-2 mb-4">
          <button
            onClick={onPrevious}
            className="p-1 pr-1.5 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-6 h-6 flex items-center justify-center"
          >
            <FontAwesomeIcon icon={faBackward} className="w-4 h-4" />
          </button>
          <button
            onClick={onPausePlay}
            className="p-1 pl-1.75 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-6 h-6 flex items-center justify-center"
          >
            <FontAwesomeIcon icon={state.isPlaying ? faPause : faPlay} className="w-4 h-4" />
          </button>
          <button
            onClick={onNext}
            className="p-1 pl-1.5 text-white rounded-full hover:bg-gray-600/80 transition-all relative backdrop-blur-sm bg-gray-500/80 w-6 h-6 flex items-center justify-center"
          >
            <FontAwesomeIcon icon={faForward} className="w-4 h-4" />
          </button>
        </div>

        {/* Visualization area */}
        <div className="flex-grow">
          <div className="h-64 rounded flex items-center justify-center">
            <p className="text-white font-semibold">
              Visualization: {state.array.join(', ')} (Iteration: {state.iteration})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;