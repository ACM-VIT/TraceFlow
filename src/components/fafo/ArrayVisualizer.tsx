import React from "react";

interface AlgorithmState {
  array: number[];
  cues: {
    comparing?: number[];
    swapping?: boolean;
    sortedIndices?: number[];
    currentI?: number;
  };
}

interface ArrayVisualizerProps {
  state: AlgorithmState;
}

const ArrayVisualizer: React.FC<ArrayVisualizerProps> = ({ state }) => {
  const maxValue = Math.max(...state.array, 1);

  const getBarColor = (index: number): string => {
    if (state.cues.swapping && state.cues.comparing?.includes(index))
      return "bg-yellow-500";
    if (state.cues.comparing?.includes(index)) return "bg-pink-500";
    if (state.cues.sortedIndices?.includes(index)) return "bg-green-500";
    if (index === state.cues.currentI) return "bg-blue-500";
    return "bg-gray-500";
  };

  return (
    <div className="h-64 flex items-end justify-center gap-4 w-full px-4">
      {state.array.map((value, index) => (
        <div
          key={index}
          className="flex flex-col items-center transition-all duration-300 ease-in-out w-15"
        >
          <div
            className={`${getBarColor(
              index
            )} w-full rounded-t flex items-center justify-center text-white text-lg transition-all duration-700 ease-in-out`}
            style={{ height: `${(value / maxValue) * 80}%`, minHeight: "60px" }}
          >
            {value}
          </div>
          <div className="text-white text-xs mt-1">{index}</div>
        </div>
      ))}
    </div>
  );
};

export default ArrayVisualizer;
