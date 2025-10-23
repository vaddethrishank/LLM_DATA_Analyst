import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult, DataRow, PredictionResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A brief, insightful summary of the data and the relationships discovered. Explain what the data is about and the key drivers for the target variable. The summary should be easy for a non-technical person to understand."
    },
    modelType: {
      type: Type.STRING,
      description: "Either 'Regression' if the target variable appears to be continuous, or 'Classification' if it appears to be categorical. Make a best guess."
    },
    featureImportance: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          feature: { type: Type.STRING },
          importance: { type: Type.NUMBER }
        },
        required: ["feature", "importance"]
      }
    },
    predictionSuggestion: {
      type: Type.STRING,
      description: "A friendly suggestion on what kind of insights the user can get by using the prediction form."
    }
  },
  required: ["summary", "modelType", "featureImportance", "predictionSuggestion"]
};

export async function analyzeDataWithGemini(csvData: string, targetVariable: string, totalRows: number): Promise<AnalysisResult> {
  const prompt = `
    You are an expert data scientist. Your task is to analyze the provided dataset to understand the relationship between feature variables and the target variable.

    The total dataset contains ${totalRows} rows. The following CSV data is a representative sample of the full dataset, potentially containing the first and last few hundred rows. Your analysis should be based on this sample, but your summary can refer to the total dataset size.

    Dataset Sample (CSV format):
    ---
    ${csvData}
    ---

    Target Variable: "${targetVariable}"

    Perform the analysis and provide the output in JSON.
    - Summary: Write a 2-4 sentence summary.
    - Model Type: Determine if the task is 'Regression' or 'Classification'.
    - Feature Importance: Calculate a normalized importance score for each feature (from 0 to 1), excluding the target variable. Sort features by descending importance.
    - Prediction Suggestion: A short, encouraging message about using the prediction feature.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as AnalysisResult;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from Gemini API.");
  }
}

const predictionSchema = {
  type: Type.OBJECT,
  properties: {
    predictedValue: {
      type: Type.STRING,
      description: "The predicted value for the target variable. Should be a string or a number consistent with the target variable's data type."
    }
  },
  required: ["predictedValue"]
};

export async function predictWithGemini(newDataPoint: DataRow, targetVariable: string): Promise<PredictionResult> {
  const prompt = `
    You are a predictive model. Based on a previous analysis of a dataset, predict the value for the target variable "${targetVariable}".

    Here is the new data point:
    ${JSON.stringify(newDataPoint)}

    Provide the prediction in JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: predictionSchema,
        temperature: 0.5
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as PredictionResult;
  } catch (error) {
    console.error("Error calling Gemini API for prediction:", error);
    throw new Error("Failed to get prediction from Gemini API.");
  }
}