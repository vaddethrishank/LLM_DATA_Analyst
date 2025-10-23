import React from 'react';
import type { AnalysisResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ result }) => {
  const chartData = [...result.featureImportance].reverse();

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Analysis Results</h2>

      <div>
        <h3 className="text-xl font-semibold mb-2 text-gray-700 dark:text-gray-300">AI Summary</h3>
        <p className="text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
          {result.summary}
        </p>
        <p className="text-sm text-gray-500 mt-2">
            Model type identified: <span className="font-semibold px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">{result.modelType}</span>
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2 text-gray-700 dark:text-gray-300">Feature Importance</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          How much each feature impacts the target variable. Higher is more important.
        </p>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart
              layout="vertical"
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
              <XAxis type="number" domain={[0, 1]} stroke="#9ca3af" />
              <YAxis dataKey="feature" type="category" width={100} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: 'rgba(31, 41, 55, 0.8)', 
                  borderColor: '#4b5563', 
                  color: '#e5e7eb',
                  borderRadius: '0.5rem'
                }}
              />
              <Legend />
              <Bar dataKey="importance" fill="#38bdf8" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};