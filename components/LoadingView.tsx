import React, { useEffect, useRef } from 'react';
import type { AnalysisResult } from '../types';
import { analyzeAbacaImage } from '../services/abacaAnalyzer';

interface LoadingViewProps {
  imageSrc: string;
  onAnalysisComplete: (result: AnalysisResult) => void;
}

const LoadingView: React.FC<LoadingViewProps> = ({ imageSrc, onAnalysisComplete }) => {
  const imageRef = useRef<HTMLImageElement>(null);
  
  useEffect(() => {
    const performAnalysis = async () => {
      if (imageRef.current) {
        try {
          const result = await analyzeAbacaImage(imageRef.current);
          onAnalysisComplete(result);
        } catch (error) {
          console.error("Analysis failed:", error);
          // Handle error, maybe show an error message and a retry button
          // For now, we'll just go back with a dummy result
          onAnalysisComplete({
            grade: 'Unknown',
            confidence: 0,
            description: 'Failed to analyze image.',
            price: 'N/A',
            uses: []
          });
        }
      }
    };
    
    // The image needs to be loaded before we can analyze it.
    const img = imageRef.current;
    if (img) {
      if (img.complete) {
        performAnalysis();
      } else {
        img.onload = performAnalysis;
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageSrc, onAnalysisComplete]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black text-white p-4 overflow-hidden">
      <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
        <img ref={imageRef} src={imageSrc} alt="Abaca Fiber for analysis" className="w-full h-full object-cover rounded-lg shadow-2xl" />
        <div className="absolute inset-0 bg-black/30 rounded-lg"></div>
        
        {/* Scanning line */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-green-300/80 shadow-[0_0_15px_3px_rgba(74,222,128,0.7)] animate-[scan-line_2s_ease-in-out_infinite]"></div>
        
        <div className="absolute inset-0 border-2 border-green-400/50 rounded-lg animate-[pulseGlow_3s_ease-in-out_infinite]"></div>
        
        {/* Corner brackets */}
        <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-green-300 rounded-tl-lg animate-[target-corners_2s_ease-in-out_infinite]"></div>
        <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-green-300 rounded-tr-lg animate-[target-corners_2s_ease-in-out_infinite]"></div>
        <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-green-300 rounded-bl-lg animate-[target-corners_2s_ease-in-out_infinite]"></div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-green-300 rounded-br-lg animate-[target-corners_2s_ease-in-out_infinite]"></div>
        
        <style>
          {`
            @keyframes scan-line {
              0% { top: 0; }
              100% { top: 100%; }
            }
            @keyframes pulseGlow {
              0%, 100% { box-shadow: 0 0 15px 5px rgba(74, 222, 128, 0.2), inset 0 0 10px 2px rgba(74, 222, 128, 0.1); }
              50% { box-shadow: 0 0 25px 10px rgba(74, 222, 128, 0.4), inset 0 0 15px 4px rgba(74, 222, 128, 0.2); }
            }
            @keyframes fadeInOut {
              0%, 100% { opacity: 0.7; }
              50% { opacity: 1; }
            }
            @keyframes target-corners {
              0% { transform: scale(0.98); opacity: 0.7; }
              50% { transform: scale(1.02); opacity: 1; }
              100% { transform: scale(0.98); opacity: 0.7; }
            }
          `}
        </style>
      </div>
      <h2 className="text-2xl font-bold mt-8 text-green-300 animate-[fadeInOut_2s_ease-in-out_infinite]">Scanning Abaca...</h2>
      <p className="text-gray-400 mt-2">Analyzing fiber characteristics.</p>
    </div>
  );
};

export default LoadingView;
