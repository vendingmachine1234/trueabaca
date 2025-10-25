
import { MODEL_URL } from '../constants';
import type { Prediction, AnalysisResult, AbacaGrade } from '../types';
import { getAbacaDetails } from './geminiService';

let model: any = null;

const loadModel = async () => {
  if (model) {
    return model;
  }
  const modelURL = MODEL_URL + 'model.json';
  const metadataURL = MODEL_URL + 'metadata.json';
  try {
    model = await window.tmImage.load(modelURL, metadataURL);
    return model;
  } catch (error) {
    console.error('Failed to load the model:', error);
    throw new Error('Could not load classification model.');
  }
};

export const analyzeAbacaImage = async (imageElement: HTMLImageElement): Promise<AnalysisResult> => {
  const tmModel = await loadModel();
  const predictions: Prediction[] = await tmModel.predict(imageElement);

  if (!predictions || predictions.length === 0) {
    throw new Error('No predictions returned from model.');
  }

  const topPrediction = predictions.reduce((prev, current) => 
    (prev.probability > current.probability) ? prev : current
  );

  const grade = topPrediction.className as AbacaGrade;
  const confidence = topPrediction.probability;
  
  try {
    const details = await getAbacaDetails(grade);
    return {
      grade,
      confidence,
      ...details,
    };
  } catch (geminiError) {
    console.error("Gemini API call failed:", geminiError);
    // Fallback data if Gemini fails
    return {
      grade,
      confidence,
      description: 'Detailed information could not be loaded. Please check your connection.',
      price: 'N/A',
      uses: ['Data unavailable'],
    };
  }
};
