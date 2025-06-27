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

interface ExplanationPanelProps {
  state: AlgorithmState;
}

const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ state }) => {
  const getExplanation = (): string => {
    if (state.cues.swapping) return "Swapping elements";
    if (state.cues.comparing?.length) return "Comparing elements";
    if (state.cues.sortedIndices?.length === state.array.length)
      return "Completed";
    if (state.cues.currentI! >= 0) return "Inserting element";
    return "Ready";
  };

  return (
    <div className="bg-opacity-10 p-2 rounded-lg text-white bg-gray-400/15 transition-colors">
      {getExplanation()}
    </div>
  );
};

export default ExplanationPanel;
