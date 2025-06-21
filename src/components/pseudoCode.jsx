import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCompress, faExpand } from '@fortawesome/free-solid-svg-icons';

const PseudoCode = ({ pseudoCode, isMinimized, onToggleMinimize, isOtherMinimized, isVisualizerExpanded }) => {
  return (
    <div
      className={`relative ${isOtherMinimized ? 'flex-1' : isMinimized ? 'flex-none h-0' : 'flex-1'} transition-all duration-300`}
    >
      {!isMinimized ? (
        <div className="relative p-4 h-full backdrop-blur-sm rounded-lg">
          <div
            style={{
              content: '""',
              position: 'absolute',
              inset: 0,
              borderRadius: '12px',
              border: '2px solid transparent',
              background: 'linear-gradient(140deg, #a855f7, #000000, #a855f7) border-box',
              WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
              mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'destination-out',
              maskComposite: 'exclude',
              pointerEvents: 'none'
            }}
            className="absolute inset-0"
          />
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold text-white">Pseudo Code</h2>
              <button
                onClick={() => {
                  //console.log('PseudoCode Minimize clicked, current isMinimized:', isMinimized);
                  onToggleMinimize();
                }}
                className="p-1 text-white rounded-full hover:bg-gray-500/80 transition-all backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center"
              >
                <FontAwesomeIcon icon={faCompress} className="w-4 h-4" />
              </button>
            </div>
            <pre className="flex-grow text-white p-2 overflow-auto max-h-full break-words">
              {pseudoCode}
            </pre>
          </div>
        </div>
      ) : (
        <button
          onClick={() => {
            
            onToggleMinimize();
          }}
          className={`absolute right-0 top-1/2 -translate-y-1/2 p-1 text-white rounded-l-full z-10 hover:bg-gray-500/80 transition-all backdrop-blur-sm bg-gray-500/80 w-8 h-8 flex items-center justify-center ${isVisualizerExpanded ? 'block' : ''}`}
        >
          <FontAwesomeIcon icon={faExpand} className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default PseudoCode;