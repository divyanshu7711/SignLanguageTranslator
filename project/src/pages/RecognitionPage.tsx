import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import WebcamCapture from '../components/recognition/WebcamCapture';
import ImageUpload from '../components/recognition/ImageUpload';
import PredictionResult from '../components/recognition/PredictionResult';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Camera, Upload, Trash2 } from 'lucide-react';
import { getPrediction } from '../utils/api';
import { Prediction, RecentTranslation } from '../types';
import { saveTranslation, clearTranslationHistory, blobToDataURL } from '../utils/storage';
import { v4 as uuidv4 } from '../utils/uuid';

enum InputMethod {
  WEBCAM = 'webcam',
  UPLOAD = 'upload',
}

const RecognitionPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<InputMethod>(InputMethod.WEBCAM);
  const [isProcessing, setIsProcessing] = useState(false);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [error, setError] = useState<string | null>(null);

  const processImage = async (imageData: File | Blob) => {
    setIsProcessing(true);
    setPrediction(null);
    setError(null);
    
    try {
      const result = await getPrediction(imageData);
      setPrediction(result);
      
      // Save to local storage
      if (result) {
        const dataUrl = await blobToDataURL(imageData);
        const translation: RecentTranslation = {
          id: uuidv4(),
          word: result.label,
          confidence: result.confidence,
          timestamp: Date.now(),
          imageUrl: dataUrl,
        };
        saveTranslation(translation);
      }
    } catch (error) {
      console.error('Error processing image:', error);
      setError(error instanceof Error ? error.message : 'Failed to process image');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClearHistory = () => {
    clearTranslationHistory();
    setPrediction(null);
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Sign Language Recognition Tool
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Use your webcam or upload an image to translate sign language gestures into text.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column - Input Methods */}
          <div className="lg:col-span-3">
            <Card>
              {/* Tab Navigation */}
              <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
                <button
                  className={`px-6 py-3 font-medium text-sm flex items-center ${
                    activeTab === InputMethod.WEBCAM
                      ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-500'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                  onClick={() => setActiveTab(InputMethod.WEBCAM)}
                >
                  <Camera size={18} className="mr-2" />
                  Use Webcam
                </button>
                <button
                  className={`px-6 py-3 font-medium text-sm flex items-center ${
                    activeTab === InputMethod.UPLOAD
                      ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-500'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                  onClick={() => setActiveTab(InputMethod.UPLOAD)}
                >
                  <Upload size={18} className="mr-2" />
                  Upload Image
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-2">
                {activeTab === InputMethod.WEBCAM ? (
                  <WebcamCapture 
                    onCapture={processImage} 
                    isProcessing={isProcessing} 
                  />
                ) : (
                  <ImageUpload 
                    onImageSelected={processImage} 
                    isProcessing={isProcessing} 
                  />
                )}
              </div>
            </Card>

            <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              <p className="flex items-center">
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 16v-4M12 8h.01"></path>
                </svg>
                Position your hands clearly in the frame for best results. Good lighting helps improve accuracy.
              </p>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <PredictionResult 
                prediction={prediction}
                isProcessing={isProcessing}
                error={error}
              />
              
              <div className="text-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearHistory}
                  icon={<Trash2 size={16} />}
                  className="text-gray-600 dark:text-gray-400"
                >
                  Clear History
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Tips for Better Recognition
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="flex flex-col items-center text-center p-6">
              <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-primary-600 dark:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Good Lighting</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Ensure your signing area is well-lit with even lighting to help  clearly see hand shapes.
              </p>
            </Card>

            <Card className="flex flex-col items-center text-center p-6">
              <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-primary-600 dark:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m8 12 3 3 6-6" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Clear Gestures</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Make deliberate, clear hand shapes and keep background distractions to a minimum.
              </p>
            </Card>

            <Card className="flex flex-col items-center text-center p-6">
              <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-primary-600 dark:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                  <path d="M10 15h4" />
                  <path d="M8 9h.01" />
                  <path d="M16 9h.01" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Correct Framing</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Position yourself so that your upper body and hands are clearly visible in the frame.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default RecognitionPage;