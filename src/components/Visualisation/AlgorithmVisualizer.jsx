import React, { useState } from 'react';
import InputHandler from './InputHandler';
import ArrayOptions from './ArrayOptions';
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

    <div className="min-h-screen p-2 sm:p-4 overflow-x-hidden w-full min-w-0 max-w-full">
      <div className={`mx-auto space-y-4 transition-all duration-300 w-full min-w-0 max-w-full sm:max-w-7xl sm:w-auto sm:min-w-[0] ${isVisualizationFullscreen ? 'sm:max-w-[95vw]' : ''}`}>

        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Array
          </h1>
        </div>

        <div className="space-y-1 w-full min-w-0 max-w-full sm:-mt-4">
          <div className="flex justify-center">
            <InputHandler onGenerate={handleArrayGenerate} />
          </div>

          <div className="flex justify-center w-full min-w-0 max-w-full sm:-mt-2">
            <ArrayOptions
              onAlgorithmSelect={handleAlgorithmSelect}
              onSearchValueChange={handleSearchValueChange}
            />
          </div>
        </div>

        {isVisualizationFullscreen ? (
          <div className="relative">
            <div className="w-full">
              <VisualizationArea 
                array={array}
                algorithm={selectedAlgorithm}
                searchValue={searchValue}
                isPlaying={isPlaying}
                onPlayStateChange={handlePlayStateChange}
                onStepChange={handleStepChange}
                onFullscreenChange={handleVisualizationFullscreen}
                isFullscreen={isVisualizationFullscreen}
              />
            </div>

            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-50 space-y-4 hidden xl:flex xl:flex-col">
              <button
                onClick={handleRestoreExplanation}
                className="bg-[#1a1a2e]/90 backdrop-blur-sm rounded-lg p-3 border border-gray-700/50 hover:bg-[#23223a]/90 transition-all duration-300 cursor-pointer group hover:scale-105 shadow-lg"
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
                className="bg-[#1a1a2e]/90 backdrop-blur-sm rounded-lg p-3 border border-gray-700/50 hover:bg-[#23223a]/90 transition-all duration-300 cursor-pointer group hover:scale-105 shadow-lg"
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
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-10 gap-4">
            <div className="xl:col-span-7">
              <VisualizationArea 
                array={array}
                algorithm={selectedAlgorithm}
                searchValue={searchValue}
                isPlaying={isPlaying}
                onPlayStateChange={handlePlayStateChange}
                onStepChange={handleStepChange}
                onFullscreenChange={handleVisualizationFullscreen}
                isFullscreen={isVisualizationFullscreen}
              />
            </div>

            <div className="xl:col-span-3 space-y-5">
              <ExplanationPanel 
                algorithm={selectedAlgorithm}
                currentStepData={currentStepData}
                searchValue={searchValue}
                array={array}
              />
              <PseudoCodePanel 
                algorithm={selectedAlgorithm}
                currentStep={currentStepData}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}