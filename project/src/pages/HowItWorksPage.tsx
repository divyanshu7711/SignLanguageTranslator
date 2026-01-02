import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

const HowItWorksPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            How Sign Language Recognition Works
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Learn about the technology behind our ML sign language translation system
          </p>
        </div>

        {/* AI Process Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            The Ml Recognition Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <Card className="flex flex-col p-6 border-t-4 border-primary-500">
              <div className="text-primary-600 dark:text-primary-400 font-bold text-lg mb-2">Step 1</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Image Capture</h3>
              <p className="text-gray-600 dark:text-gray-300 flex-grow">
                The system captures a video frame or image containing sign language gestures from your webcam or uploaded files.
              </p>
              <div className="mt-4 w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600 dark:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
            </Card>

            {/* Step 2 */}
            <Card className="flex flex-col p-6 border-t-4 border-primary-500">
              <div className="text-primary-600 dark:text-primary-400 font-bold text-lg mb-2">Step 2</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Hand Detection</h3>
              <p className="text-gray-600 dark:text-gray-300 flex-grow">
                Advanced computer vision algorithms identify and isolate hand positions, shapes, and movements within the frame.
              </p>
              <div className="mt-4 w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600 dark:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5h3a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
                  <path d="M17 11h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z" />
                  <path d="M5 11h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z" />
                </svg>
              </div>
            </Card>

            {/* Step 3 */}
            <Card className="flex flex-col p-6 border-t-4 border-primary-500">
              <div className="text-primary-600 dark:text-primary-400 font-bold text-lg mb-2">Step 3</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Feature Extraction</h3>
              <p className="text-gray-600 dark:text-gray-300 flex-grow">
                The neural network extracts key features from hand positions, analyzing relationships between fingers, palm orientation, and movement patterns.
              </p>
              <div className="mt-4 w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600 dark:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6 11h-5a1 1 0 0 1-1-1V6a1 1 0 0 1 2 0v4h4a1 1 0 0 1 0 2z" />
                </svg>
              </div>
            </Card>

            {/* Step 4 */}
            <Card className="flex flex-col p-6 border-t-4 border-primary-500">
              <div className="text-primary-600 dark:text-primary-400 font-bold text-lg mb-2">Step 4</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Classification</h3>
              <p className="text-gray-600 dark:text-gray-300 flex-grow">
                The Ml model compares the extracted features against its trained dataset of ASL signs to identify the most likely match and provide a confidence score.
              </p>
              <div className="mt-4 w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600 dark:text-primary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <path d="M22 4 12 14.01l-3-3" />
                </svg>
              </div>
            </Card>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Our Technology Stack
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <svg className="h-6 w-6 mr-2 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                Neural Network Architecture
              </h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                  Deep convolutional neural networks (CNNs) for image processing
                </li>
                <li className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                  Transfer learning using pre-trained models like ResNet and MobileNet
                </li>
                <li className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                  Advanced image segmentation for hand isolation
                </li>
                <li className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                  Multi-stage pipeline for real-time performance
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <svg className="h-6 w-6 mr-2 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Training Data
              </h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                  Extensive dataset of ASL signs with thousands of examples
                </li>
                <li className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                  Data augmentation techniques to improve robustness
                </li>
                <li className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                  Continuous model improvement through active learning
                </li>
                <li className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                  Privacy-focused approach to user data handling
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Machine Learning Model */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-primary-600 to-accent-700 rounded-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 text-white">
                <h2 className="text-2xl font-bold mb-4">Our Machine Learning Model</h2>
                <p className="mb-4">
                  Our custom-trained neural network has been developed using over 100,000 labeled images of American Sign Language gestures.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="M22 4 12 14.01l-3-3" />
                    </svg>
                    95% accuracy on common ASL signs
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="M22 4 12 14.01l-3-3" />
                    </svg>
                    Real-time processing capabilities
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="M22 4 12 14.01l-3-3" />
                    </svg>
                    Continuous improvement through feedback
                  </li>
                </ul>
              </div>
              <div className="hidden md:block">
                <img 
                  src="https://images.pexels.com/photos/7516544/pexels-photo-7516544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Machine learning visualization" 
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Try It Yourself?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Experience the power of our sign language recognition technology firsthand.
          </p>
          <Button 
            size="lg" 
            onClick={() => navigate('/recognition')}
            icon={<ArrowRight size={20} />}
          >
            Go to Recognition Tool
          </Button>
        </section>
      </div>
    </MainLayout>
  );
};

export default HowItWorksPage;