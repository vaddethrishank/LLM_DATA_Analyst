
import React, { useState, useEffect } from 'react';
import type { DataRow } from '../types';

interface PredictionPaneProps {
  headers: string[];
  onPredict: (data: DataRow) => void;
  isLoading: boolean;
  result: string | null;
  targetVariable: string;
  suggestion: string;
}

export const PredictionPane: React.FC<PredictionPaneProps> = ({ headers, onPredict, isLoading, result, targetVariable, suggestion }) => {
  const [formData, setFormData] = useState<DataRow>({});

  useEffect(() => {
    const initialData: DataRow = {};
    headers.forEach(header => {
      initialData[header] = '';
    });
    setFormData(initialData);
  }, [headers]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(formData);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 h-full">
      <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Make a Prediction</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 italic">{suggestion}</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        {headers.map((header) => (
          <div key={header}>
            <label htmlFor={header} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {header}
            </label>
            <input
              type="text"
              name={header}
              id={header}
              value={formData[header] || ''}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder={`Enter value for ${header}`}
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400"
        >
          {isLoading ? 'Predicting...' : 'Predict'}
        </button>
      </form>
      {result && (
        <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/50 border border-green-200 dark:border-green-700 rounded-lg text-center">
          <p className="text-sm font-medium text-green-800 dark:text-green-200">Predicted {targetVariable}:</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-300">{result}</p>
        </div>
      )}
    </div>
  );
};
