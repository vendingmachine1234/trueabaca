import React from 'react';
import type { AnalysisResult } from '../types';
import { DocumentTextIcon, CurrencyDollarIcon, WrenchScrewdriverIcon, CheckCircleIcon } from './Icons';

interface ResultsViewProps {
  result: AnalysisResult;
  imageSrc: string;
  onScanAgain: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ result, imageSrc, onScanAgain }) => {
  const confidencePercentage = (result.confidence * 100).toFixed(1);

  return (
    <div className="w-full h-full bg-gray-900 text-white flex flex-col font-sans">
      {/* Top section with background image and hero result */}
      <div
        className="relative w-full h-1/3 min-h-[280px] bg-cover bg-center"
        style={{ backgroundImage: `url(${imageSrc})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 w-full">
          <p className="text-gray-400 text-lg">Identified Grade</p>
          <h1 className="text-7xl font-bold text-green-300 leading-none tracking-tighter">{result.grade}</h1>
          <div className="w-full bg-gray-700/50 rounded-full h-1.5 mt-3">
            <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${confidencePercentage}%` }}></div>
          </div>
          <p className="text-right text-gray-300 text-sm mt-1">{confidencePercentage}% Confidence</p>
        </div>
      </div>

      {/* Scrollable content section */}
      <div className="flex-grow p-6 overflow-y-auto pb-28 space-y-8">
        <DetailSection icon={<DocumentTextIcon className="w-6 h-6 text-green-400" />} title="Description">
          <p className="text-gray-300 leading-relaxed">{result.description}</p>
        </DetailSection>

        <DetailSection icon={<CurrencyDollarIcon className="w-6 h-6 text-green-400" />} title="Estimated Price">
          <p className="text-2xl font-semibold text-white">{result.price}</p>
        </DetailSection>

        <DetailSection icon={<WrenchScrewdriverIcon className="w-6 h-6 text-green-400" />} title="Common Uses">
          <ul className="space-y-2">
            {result.uses.map((use, index) => (
              <li key={index} className="flex items-start">
                <CheckCircleIcon className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300">{use}</span>
              </li>
            ))}
          </ul>
        </DetailSection>
      </div>

      {/* Fixed "Scan Another" button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-900 to-transparent">
         <div className="max-w-md mx-auto">
            <button
              onClick={onScanAgain}
              className="w-full bg-green-500 text-white font-bold py-4 px-4 rounded-lg hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 shadow-lg shadow-green-500/20"
            >
              Scan Another
            </button>
         </div>
      </div>
    </div>
  );
};

interface DetailSectionProps {
    icon: React.ReactNode;
    title: string;
    children: React.ReactNode;
}

const DetailSection: React.FC<DetailSectionProps> = ({ icon, title, children }) => (
    <div>
        <div className="flex items-center mb-3">
            {icon}
            <h3 className="text-xl font-semibold text-green-300 ml-3">{title}</h3>
        </div>
        <div className="border-l-2 border-gray-700 pl-5 ml-3">
            {children}
        </div>
    </div>
);


export default ResultsView;