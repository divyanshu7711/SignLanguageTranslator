import { Prediction } from '../types';

// Use environment variable for API URL with fallback
// // use the correct URL where FastAPI is running
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/predict/';
//                                     port 8000   ^         add trailing slash ^


/**
 * Sends an image to the backend API for sign language recognition
 * @param imageData - Image file or blob from webcam
 * @returns Promise with prediction results
 */
export const getPrediction = async (imageData: File | Blob): Promise<Prediction> => {
  try {
    // Check if the image data is valid
    if (!imageData) {
      throw new Error('No image data provided');
    }

    const formData = new FormData();
    formData.append('file', imageData);

    const response = await fetch(API_URL, {
      method: 'POST',
      body: formData,
      // Add headers for better error handling
      headers: {
        'Accept': 'application/json',
      },
    }).catch(error => {
      // Handle network errors
      console.error('Network error:', error);
      throw new Error('Network error: Unable to reach the recognition service. Please check if the backend server is running.');
    });

    if (!response.ok) {
      // Handle HTTP errors with specific status codes
      const errorMessage = await response.text().catch(() => 'Unknown error');
      throw new Error(`API error (${response.status}): ${errorMessage}`);
    }

    const data = await response.json().catch(() => {
      throw new Error('Invalid response format from server');
    });
    
    if (data.error) {
      throw new Error(`Server error: ${data.error}`);
    }

    if (!data.label || typeof data.confidence !== 'number') {
      throw new Error('Invalid prediction data received from server');
    }
    
    return {
      label: data.label,
      confidence: data.confidence / 100, // Convert percentage to decimal
    };
  } catch (error) {
    // Log the full error for debugging
    console.error('Prediction error:', error);
    
    // Rethrow with a user-friendly message
    throw new Error(
      error instanceof Error 
        ? error.message 
        : 'An unexpected error occurred while processing the image'
    );
  }
};