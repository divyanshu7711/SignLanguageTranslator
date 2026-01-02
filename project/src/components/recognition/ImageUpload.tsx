import React, { useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import Button from '../ui/Button';

interface ImageUploadProps {
  onImageSelected: (file: File) => void;
  isProcessing: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, isProcessing }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }
    
    // Create preview
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    
    // Notify parent component
    onImageSelected(file);
  };

  const handleClearImage = () => {
    setPreview(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-lg">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          ref={fileInputRef}
          className="hidden"
          disabled={isProcessing}
        />
        
        {/* Upload area */}
        <div className={`
          border-2 border-dashed rounded-lg p-4 text-center transition-colors
          ${error 
            ? 'border-error-500 bg-error-50 dark:border-error-700 dark:bg-error-900 dark:bg-opacity-20' 
            : 'border-gray-300 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500'}
          ${preview ? 'bg-gray-100 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'}
        `}>
          {preview ? (
            <div className="relative">
              <img 
                src={preview} 
                alt="Upload preview" 
                className="max-h-[400px] mx-auto rounded"
              />
              
              {/* Processing overlay */}
              {isProcessing && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded">
                  <div className="text-white text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white mx-auto"></div>
                    <p className="mt-2">Processing...</p>
                  </div>
                </div>
              )}
              
              {/* Clear button */}
              <button 
                onClick={handleClearImage}
                disabled={isProcessing}
                className="absolute top-2 right-2 p-1 bg-white dark:bg-gray-800 rounded-full shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Clear image"
              >
                <X size={20} className="text-gray-700 dark:text-gray-200" />
              </button>
            </div>
          ) : (
            <div 
              className="py-12 cursor-pointer" 
              onClick={triggerFileInput}
            >
              <Upload size={40} className="mx-auto text-gray-400 dark:text-gray-600" />
              <p className="mt-4 text-gray-700 dark:text-gray-300 font-medium">
                Click to upload an image
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                PNG, JPG, GIF up to 10MB
              </p>
              
              {error && (
                <p className="mt-2 text-sm text-error-600 dark:text-error-400">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>
        
        {/* Upload button */}
        {!preview ? (
          <Button
            className="mt-4 w-full"
            onClick={triggerFileInput}
            disabled={isProcessing}
            icon={<Upload size={18} />}
            variant="primary"
            size="lg"
          >
            Select Image
          </Button>
        ) : (
          <div className="flex mt-4 space-x-2">
            <Button
              className="flex-1"
              onClick={handleClearImage}
              disabled={isProcessing}
              variant="outline"
              size="lg"
            >
              Clear
            </Button>
            <Button
              className="flex-1"
              onClick={triggerFileInput}
              disabled={isProcessing}
              icon={<Upload size={18} />}
              variant="primary"
              size="lg"
            >
              Upload New
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;