import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import Button from '../ui/Button';
import { Camera } from 'lucide-react';

interface WebcamCaptureProps {
  onCapture: (imageBlob: Blob) => void;
  isProcessing: boolean;
}

const WebcamCapture: React.FC<WebcamCaptureProps> = ({ onCapture, isProcessing }) => {
  const webcamRef = useRef<Webcam>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Set up webcam constraints
  const videoConstraints = {
    width: 640,
    height: 480,
    facingMode: 'user',
  };

  // Handle successful camera initialization
  const handleUserMedia = () => {
    setIsCameraReady(true);
    setCameraError(null);
  };

  // Handle camera errors
  const handleCameraError = (error: string | DOMException) => {
    console.error('Camera error:', error);
    const errorMessage = typeof error === 'string' 
      ? error 
      : 'Unable to access camera. Please ensure camera permissions are granted.';
    setCameraError(errorMessage);
    setIsCameraReady(false);
  };

  // Capture image from webcam
  const captureImage = useCallback(() => {
    if (!webcamRef.current) return;
    
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return;
    
    // Convert base64 image to blob
    fetch(imageSrc)
      .then(res => res.blob())
      .then(blob => {
        onCapture(blob);
      })
      .catch(error => {
        console.error('Error capturing image:', error);
      });
  }, [webcamRef, onCapture]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-lg overflow-hidden rounded-lg border-2 border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800">
        {cameraError ? (
          <div className="flex h-[480px] items-center justify-center text-center p-4">
            <div className="text-error-600 dark:text-error-400">
              <div className="mb-3">
                <svg className="w-12 h-12 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
              </div>
              <p>{cameraError}</p>
              <Button 
                className="mt-4" 
                onClick={() => {
                  setCameraError(null);
                  setIsCameraReady(false);
                }}
              >
                Retry
              </Button>
            </div>
          </div>
        ) : (
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
            onUserMedia={handleUserMedia}
            onUserMediaError={handleCameraError}
            mirrored={true}
            className="w-full h-auto"
          />
        )}
        
        {/* Loading indicator */}
        {isProcessing && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white mx-auto"></div>
              <p className="mt-2">Processing...</p>
            </div>
          </div>
        )}
      </div>

      <Button
        className="mt-4 w-full max-w-lg"
        disabled={!isCameraReady || isProcessing}
        onClick={captureImage}
        loading={isProcessing}
        icon={<Camera size={20} />}
        variant="primary"
        size="lg"
      >
        Capture Sign
      </Button>
    </div>
  );
};

export default WebcamCapture;