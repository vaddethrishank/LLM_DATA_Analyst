

import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { DataTable } from './components/DataTable';
import { TargetSelector } from './components/TargetSelector';
import { AnalysisResults } from './components/AnalysisResults';
import { PredictionPane } from './components/PredictionPane';
import { Loader } from './components/Loader';
import { Welcome } from './components/Welcome';
import { ErrorDisplay } from './components/ErrorDisplay';
import { analyzeDataWithGemini, predictWithGemini } from './services/geminiService';
import type { AnalysisResult, DataRow } from './types';

// @ts-ignore
const Papa = window.Papa;

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<DataRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [targetVariable, setTargetVariable] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [predictionResult, setPredictionResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPredicting, setIsPredicting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const resetState = () => {
    setFile(null);
    setData([]);
    setHeaders([]);
    setTargetVariable('');
    setAnalysisResult(null);
    setPredictionResult(null);
    setIsLoading(false);
    setIsPredicting(false);
    setError(null);
  };

  const handleFileChange = (selectedFile: File) => {
    if (selectedFile) {
      resetState();
      setFile(selectedFile);
      setIsLoading(true);
      setError(null);
      
      Papa.parse(selectedFile, {
        header: true,
        skipEmptyLines: true,
        complete: (results: any) => {
          setHeaders(results.meta.fields);
          setData(results.data);
          setIsLoading(false);
        },
        error: (err: any) => {
          setError(`CSV Parsing Error: ${err.message}`);
          setIsLoading(false);
        },
      });
    }
  };
  
  const handleAnalyze = useCallback(async () => {
    if (!data.length || !targetVariable) {
      setError("Please upload data and select a target variable before analyzing.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setPredictionResult(null);

    try {
      // If data is too large, send a sample (head and tail) to avoid exceeding token limit.
      const MAX_ROWS_FOR_ANALYSIS = 500;
      let dataForAnalysis = data;
      if (data.length > MAX_ROWS_FOR_ANALYSIS) {
        const head = data.slice(0, MAX_ROWS_FOR_ANALYSIS / 2);
        const tail = data.slice(data.length - (MAX_ROWS_FOR_ANALYSIS / 2));
        dataForAnalysis = [...head, ...tail];
      }

      const csvString = Papa.unparse(dataForAnalysis);
      const result = await analyzeDataWithGemini(csvString, targetVariable, data.length);
      setAnalysisResult(result);
    } catch (e: any) {
      setError(`Analysis failed: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [data, targetVariable]);
  
  const handlePredict = useCallback(async (predictionData: DataRow) => {
    if (!analysisResult) {
      setError("Please perform an analysis before making a prediction.");
      return;
    }

    setIsPredicting(true);
    setError(null);
    setPredictionResult(null);

    try {
      const result = await predictWithGemini(predictionData, targetVariable);
      // FIX: Convert predictedValue to string to match state type.
      setPredictionResult(String(result.predictedValue));
    } catch (e: any) {
      setError(`Prediction failed: ${e.message}`);
    } finally {
      setIsPredicting(false);
    }
  }, [analysisResult, targetVariable]);

  const featureHeaders = headers.filter(h => h !== targetVariable);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 mb-2">
            AI-Powered Data Analysis
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Upload your CSV, select a target variable, and let Gemini uncover insights and make predictions.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <FileUpload onFileChange={handleFileChange} file={file} />
            <TargetSelector 
              headers={headers} 
              targetVariable={targetVariable} 
              onTargetChange={setTargetVariable} 
              onAnalyze={handleAnalyze}
              disabled={!data.length}
            />
          </div>
        </div>

        {error && <ErrorDisplay message={error} />}
        
        {isLoading && !data.length && <Loader text="Parsing CSV file..." />}

        {data.length > 0 && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Data Preview</h2>
            <DataTable headers={headers} data={data.slice(0, 5)} />
          </div>
        )}
        
        {isLoading && data.length > 0 && <Loader text="Gemini is analyzing your data..." />}

        {!isLoading && !analysisResult && !file && <Welcome />}

        {analysisResult && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <AnalysisResults result={analysisResult} />
            </div>
            <div className="lg:col-span-2">
              <PredictionPane 
                headers={featureHeaders} 
                onPredict={handlePredict} 
                isLoading={isPredicting}
                result={predictionResult}
                targetVariable={targetVariable}
                suggestion={analysisResult.predictionSuggestion}
              />
            </div>
          </div>
        )}

      </main>
      <footer className="text-center p-4 text-sm text-gray-500 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} Gemini Data Analyst. All rights reserved.</p>
      </footer>
    </div>
  );
}