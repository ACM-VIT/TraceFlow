import React, { useState } from 'react';
import InputHandler from './InputHandler';
import AlgorithmSelector from './AlgorithmSelector';
import VisualizationArea from './VisualizationArea';
import ExplanationPanel from './ExplanationPanel';
import PseudoCodePanel from './PseudoCodePanel';

export default function AlgorithmVisualizer() {
  const [array, setArray] = useState([10, 20, 30, 40, 50]); 
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStepData, setCurrentStepData] = useState(null);
  const [isVisualizationFullscreen, setIsVisualizationFullscreen] = useState(false);

  const handleArrayGenerate = (newArray) => {
    setArray(newArray);
    setIsPlaying(false);
    setCurrentStepData(null);
  };

  const handleAlgorithmSelect = (algorithm) => {
    setSelectedAlgorithm(algorithm);
    setIsPlaying(false);
    setCurrentStepData(null);
  };

  const handleSearchValueChange = (value) => {
    setSearchValue(value);
    setIsPlaying(false);
    setCurrentStepData(null);
  };

  const handlePlayStateChange = (playing) => {
    setIsPlaying(playing);
  };

  const handleStepChange = (stepData) => {
    setCurrentStepData(stepData);
  };

  const handleVisualizationFullscreen = (isFullscreen) => {
    setIsVisualizationFullscreen(isFullscreen);
  };

  const handleRestoreExplanation = () => {
    setIsVisualizationFullscreen(false);
  };

  const handleRestorePseudoCode = () => {
    setIsVisualizationFullscreen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f23] to-[#1a1a2e] p-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center py-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Algorithm Visualizer
          </h1>
          <p className="text-gray-400 text-lg">
            Interactive visualization of sorting and searching algorithms
          </p>
        </div>
        <div className="flex justify-center">
          <InputHandler onGenerate={handleArrayGenerate} />
        </div>

        <div className="flex justify-center">
          <AlgorithmSelector 
            onAlgorithmSelect={handleAlgorithmSelect}
            onSearchValueChange={handleSearchValueChange}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 relative">
          <div className={`transition-all duration-300 ${isVisualizationFullscreen ? 'xl:col-span-3' : 'xl:col-span-2'}`}>
            <VisualizationArea 
              array={array}
              algorithm={selectedAlgorithm}
              searchValue={searchValue}
              isPlaying={isPlaying}
              onPlayStateChange={handlePlayStateChange}
              onStepChange={handleStepChange}
              onFullscreenChange={handleVisualizationFullscreen}
            />
          </div>

          <div className={`space-y-6 transition-all duration-300 ${isVisualizationFullscreen ? 'xl:hidden' : ''}`}>
            <ExplanationPanel 
              algorithm={selectedAlgorithm}
              currentStepData={currentStepData}
              searchValue={searchValue}
              array={array}
            />
            <PseudoCodePanel 
              algorithm={selectedAlgorithm}
            />
          </div>

          {isVisualizationFullscreen && (
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-50 space-y-4 hidden xl:flex xl:flex-col">
              <button
                onClick={handleRestoreExplanation}
                className="bg-[#1a1a2e] rounded-lg p-3 border border-gray-700/50 hover:bg-[#23223a] transition-all duration-300 cursor-pointer group hover:scale-105 shadow-lg"
                title="Show Explanation Panel"
              >
                <div className="flex flex-col items-center gap-2">
                  <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs text-gray-400 group-hover:text-white transition-colors font-medium">Info</span>
                </div>
              </button>
              
              <button
                onClick={handleRestorePseudoCode}
                className="bg-[#1a1a2e] rounded-lg p-3 border border-gray-700/50 hover:bg-[#23223a] transition-all duration-300 cursor-pointer group hover:scale-105 shadow-lg"
                title="Show Pseudo Code Panel"
              >
                <div className="flex flex-col items-center gap-2">
                  <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  <span className="text-xs text-gray-400 group-hover:text-white transition-colors font-medium">Code</span>
                </div>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}