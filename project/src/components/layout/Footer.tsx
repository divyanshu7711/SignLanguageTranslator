import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-dark-card dark:text-dark-text py-8 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and description */}
          <div className="md:col-span-1">
            <div className="flex items-center">
              <span className="text-primary-600 dark:text-primary-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2v-2"></path>
                  <path d="M14.5 15a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5z"></path>
                  <path d="M20 9v9a2 2 0 0 1-2 2h-6"></path>
                  <path d="M12 17l-2-2 2-2"></path>
                </svg>
              </span>
              <span className="ml-2 font-semibold text-lg text-gray-900 dark:text-white">SDS</span>
            </div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              Breaking communication barriers with ML-powered sign language recognition technology.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-1">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/" className="text-base text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/recognition" className="text-base text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Recognition Tool
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-base text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-base text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div className="md:col-span-1">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 tracking-wider uppercase">
              Connect With Us
            </h3>
            <div className="mt-4 flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                <span className="sr-only">GitHub</span>
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
              <a href="mailto:contact@signai.example.com" className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                <span className="sr-only">Email</span>
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-6">
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            &copy; {new Date().getFullYear()} SDS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;