
import React from 'react';

interface TargetSelectorProps {
  headers: string[];
  targetVariable: string;
  onTargetChange: (value: string) => void;
  onAnalyze: () => void;
  disabled: boolean;
}

const AnalyzeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M5 12a1 1 0 102 0V6.414l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L5 6.414V12zM15 8a1 1 0 10-2 0v5.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L15 13.586V8z" />
    </svg>
);


export const TargetSelector: React.FC<TargetSelectorProps> = ({ headers, targetVariable, onTargetChange, onAnalyze, disabled }) => {
  return (
    <div className="flex flex-col justify-center h-full space-y-4">
      <div>
        <label htmlFor="target-variable" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-200">
          Select Target Variable
        </label>
        <select
          id="target-variable"
          value={targetVariable}
          onChange={(e) => onTargetChange(e.target.value)}
          disabled={disabled}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <option value="">-- Choose a column to predict --</option>
          {headers.map((header) => (
            <option key={header} value={header}>
              {header}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={onAnalyze}
        disabled={!targetVariable || disabled}
        className="w-full inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-white bg-gradient-to-r from-blue-500 to-teal-400 rounded-lg hover:bg-gradient-to-l focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
      >
        <AnalyzeIcon />
        Analyze with Gemini
      </button>
    </div>
  );
};
