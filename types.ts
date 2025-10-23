
export type DataRow = {
  [key: string]: string | number;
};

export type FeatureImportance = {
  feature: string;
  importance: number;
};

export type AnalysisResult = {
  summary: string;
  modelType: 'Regression' | 'Classification' | string;
  featureImportance: FeatureImportance[];
  predictionSuggestion: string;
};

export type PredictionResult = {
  predictedValue: string | number;
};
