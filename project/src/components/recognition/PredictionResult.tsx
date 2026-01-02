import React, { useEffect, useState } from 'react';
import { Prediction, RecentTranslation } from '../../types';
import Card from '../ui/Card';
import { CheckCircle, Clock, BarChart2, AlertCircle } from 'lucide-react';
import { getRecentTranslations } from '../../utils/storage';

interface PredictionResultProps {
  prediction: Prediction | null;
  isProcessing: boolean;
  error?: string | null;
}

const confidenceColors = (confidence: number) => {
  if (confidence >= 0.9) return 'bg-success-500';
  if (confidence >= 0.7) return 'bg-primary-500';
  if (confidence >= 0.5) return 'bg-warning-500';
  return 'bg-error-500';
};

const confidenceText = (confidence: number) => {
  if (confidence >= 0.9) return 'Very High';
  if (confidence >= 0.7) return 'High';
  if (confidence >= 0.5) return 'Medium';
  return 'Low';
};

const PredictionResult: React.FC<PredictionResultProps> = ({ prediction, isProcessing, error }) => {
  const [recentTranslations, setRecentTranslations] = useState<RecentTranslation[]>([]);

  useEffect(() => {
    setRecentTranslations(getRecentTranslations());
  }, [prediction]);

  if (isProcessing) {
    return (
      <Card className="animate-pulse">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-1/2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {error ? (
        <Card className="animate-fade-in bg-error-50 dark:bg-error-900 dark:bg-opacity-20">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <AlertCircle className="h-6 w-6 text-error-500" />
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-error-800 dark:text-error-200">
                Sign Not Detected
              </h3>
              <p className="mt-2 text-error-600 dark:text-error-300">
                {error}
              </p>
              <p className="mt-2 text-sm text-error-500 dark:text-error-400">
                Please try again with a clearer image or different hand position.
              </p>
            </div>
          </div>
        </Card>
      ) : prediction && (
        <Card className="animate-fade-in">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                Translation Result
              </h3>
              <p className="text-3xl font-bold mt-2 text-primary-600 dark:text-primary-400">
                {prediction.label}
              </p>
            </div>
            <div className="flex items-center">
              <div className="mr-2">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Confidence</span>
                <div className="flex items-center mt-1">
                  <BarChart2 size={16} className="mr-1 text-gray-600 dark:text-gray-300" />
                  <span className="font-medium">{confidenceText(prediction.confidence)}</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden border-2">
                <div 
                  className={`h-full w-full ${confidenceColors(prediction.confidence)}`}
                  style={{ opacity: prediction.confidence }}
                ></div>
                <span className="absolute text-white font-bold text-xs">
                  {Math.round(prediction.confidence * 100)}%
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Recent translations */}
      {recentTranslations.length > 0 && (
        <div className="animate-slide-up">
          <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4 flex items-center">
            <Clock size={18} className="mr-2 text-gray-600 dark:text-gray-300" />
            Recent Translations
          </h3>
          <div className="space-y-3">
            {recentTranslations.slice(0, 5).map((item) => (
              <Card key={item.id} className="flex items-center justify-between py-3 px-4">
                <div className="flex items-center">
                  <CheckCircle size={18} className="text-primary-500 dark:text-primary-400 mr-3" />
                  <div>
                    <p className="font-medium">{item.word}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(item.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <div className="text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    confidenceColors(item.confidence)} bg-opacity-20 text-gray-900 dark:text-white`}>
                    {Math.round(item.confidence * 100)}%
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {!prediction && !error && !isProcessing && recentTranslations.length === 0 && (
        <Card className="text-center py-12">
          <div className="mx-auto w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
            <AlertCircle size={32} className="text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-xl font-medium text-gray-800 dark:text-white">
            No translations yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">
            Capture a sign using your webcam or upload an image to get a translation.
          </p>
        </Card>
      )}
    </div>
  );
};

export default PredictionResult;