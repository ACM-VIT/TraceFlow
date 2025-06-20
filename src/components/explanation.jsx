import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCompress, faExpand } from '@fortawesome/free-solid-svg-icons';

const Explanation = ({ array, iteration, target, comparison, isMinimized, onToggleMinimize, isOtherMinimized, isVisualizerExpanded }) => {
  return (
    <div
      className={`relative ${
        isOtherMinimized ? 'flex-1' : isMinimized ? 'flex-none h-0' : 'flex-1'
      } transition-all duration-300`}
    >
      {!isMinimized ? (
        <div 
          className="relative p-4 h-full rounded-lg"
          style={{
            position: 'relative',
          }}
        >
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
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-white">Explanation</h2>
              <button
                onClick={() => {
                  console.log('Explanation Minimize clicked, current isMinimized:', isMinimized);
                  onToggleMinimize();
                }}
                className="p-1 text-white rounded-full hover:bg-gray-500/80 transition-all backdrop-blur-sm"
                style={{ background: 'rgba(107, 114, 128, 0.8)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <FontAwesomeIcon icon={faCompress} className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-grow grid grid-cols-1 gap-4">
  <div className="flex-grow grid grid-cols-1 gap-4">
  <div className=" bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
    array - [{array.join(', ')}]
  </div>
  <div className=" bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
    I - {iteration}th iteration
  </div>
  <div className=" bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
    target - {target}
  </div>
  <div className=" bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
    comparison - {comparison}
  </div>
</div>
</div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => {
            console.log('Explanation Expand clicked');
            onToggleMinimize();
          }}
          className={`absolute right-0 top-1/2 transform -translate-y-1/2 p-1 text-white rounded-l-full z-10 hover:bg-gray-500/80 transition-all backdrop-blur-sm ${
            isVisualizerExpanded ? 'block' : ''
          }`}
          style={{ background: 'rgba(107, 114, 128, 0.8)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <FontAwesomeIcon icon={faExpand} className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default Explanation;