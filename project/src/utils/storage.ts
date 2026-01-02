import { RecentTranslation } from '../types';

const STORAGE_KEY = 'signLanguageTranslations';
const MAX_HISTORY = 10;

/**
 * Retrieves recent translations from local storage
 */
export const getRecentTranslations = (): RecentTranslation[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error retrieving translations from storage:', error);
    return [];
  }
};

/**
 * Saves a new translation to local storage
 */
export const saveTranslation = (translation: RecentTranslation): void => {
  try {
    const current = getRecentTranslations();
    
    // Add new translation to the beginning and limit history length
    const updated = [translation, ...current].slice(0, MAX_HISTORY);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving translation to storage:', error);
  }
};

/**
 * Clears all translation history
 */
export const clearTranslationHistory = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing translation history:', error);
  }
};

/**
 * Generates a data URL from a blob/file
 */
export const blobToDataURL = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};