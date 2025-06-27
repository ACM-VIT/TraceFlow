// src/components/AlgoLayout/types.ts
export interface AlgorithmState {
  array: number[];
  currentI: number;
  currentJ: number;
  comparing: number[];
  swapping: boolean;
  sortedIndices: number[];
  isPlaying: boolean;
  comparisons: number;
  swaps: number;
}

export interface VisualizerProps {
  state: AlgorithmState;
  onPausePlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onArrayChange?: (newArray: number[]) => void;
  mobileView?: boolean;
}