import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Book3DScene from '../components/ui/Book3DScene';

const LandingPage = () => {
  const [showText, setShowText] = useState(false);
  const [bookOpened, setBookOpened] = useState(false);

  useEffect(() => {
    // Start the book opening animation after a short delay
    const timer1 = setTimeout(() => {
      setBookOpened(true);
    }, 1500);

    return () => {
      clearTimeout(timer1);
    };
  }, []);

  const handleAnimationComplete = () => {
    setShowText(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      {/* Custom Styles */}
      <style>{`
        .text-reveal {
          opacity: 0;
          transform: translateY(30px) scale(0.8);
          transition: all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .text-reveal.show {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .glow-effect {
          text-shadow: 0 0 20px rgba(59, 130, 246, 0.5),
                       0 0 40px rgba(59, 130, 246, 0.3),
                       0 0 60px rgba(59, 130, 246, 0.1);
          animation: glow 2s ease-in-out infinite alternate;
        }

        @keyframes glow {
          from {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.5),
                         0 0 40px rgba(59, 130, 246, 0.3),
                         0 0 60px rgba(59, 130, 246, 0.1);
          }
          to {
            text-shadow: 0 0 30px rgba(59, 130, 246, 0.8),
                         0 0 60px rgba(59, 130, 246, 0.5),
                         0 0 80px rgba(59, 130, 246, 0.3);
          }
        }

        .floating-animation {
          animation: float 8s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-stops));
        }

        /* Enhanced book container styling */
        .book-container {
          position: relative;
          z-index: 10;
        }

        .book-container::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
          transform: translate(-50%, -50%);
          border-radius: 50%;
          animation: pulse-glow 3s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.3;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.6;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }
      `}</style>

      {/* Hero Section */}
      <div className="pt-20 pb-16 sm:pt-24 sm:pb-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Enhanced 3D Book Scene */}
            <div className="mb-12 floating-animation relative book-container">
              <Book3DScene 
                isOpen={bookOpened} 
                onAnimationComplete={handleAnimationComplete}
              />
            </div>

            {/* Animated Title */}
            <h1 className={`text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl text-reveal ${showText ? 'show' : ''}`}>
              <span className="block mb-2">AI-Powered Education with</span>
              <span className={`block text-primary-400 ${showText ? 'glow-effect' : ''}`}>
                NeuroNet
              </span>
            </h1>

            <p className={`mt-6 max-w-md mx-auto text-base text-gray-300 sm:text-lg md:mt-8 md:text-xl md:max-w-3xl text-reveal ${showText ? 'show' : ''}`}
               style={{ transitionDelay: '0.5s' }}>
              Revolutionize learning and teaching with cutting-edge AI tools. Generate educational videos, 
              create audiobooks, analyze complex texts, and ensure academic integrity - all in one platform.
            </p>

            <div className={`mt-8 flex flex-col sm:flex-row gap-4 justify-center text-reveal ${showText ? 'show' : ''}`}
                 style={{ transitionDelay: '1s' }}>
              <Link
                to="/ai-companion"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-500 hover:bg-primary-600 transition-all duration-300 md:py-4 md:text-lg md:px-10 hover:scale-105 hover:shadow-lg transform"
              >
                AI Companion
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center px-8 py-3 border border-gray-600 text-base font-medium rounded-md text-gray-300 bg-gray-800 hover:bg-gray-700 transition-all duration-300 md:py-4 md:text-lg md:px-10 hover:scale-105 hover:shadow-lg transform"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full opacity-20 animate-ping"></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-blue-500 rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-blue-300 rounded-full opacity-25 animate-bounce"></div>
          <div className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-blue-600 rounded-full opacity-20 animate-ping"></div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-800 relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2314b8a6' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              AI-Powered Educational Tools
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-300">
              Empowering students and teachers with intelligent learning solutions
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {/* Feature 1 - Educational Video Generator */}
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center">
                  <div className="h-16 w-16 bg-primary-900/20 rounded-lg flex items-center justify-center group-hover:bg-primary-800/30 transition-colors duration-300 group-hover:rotate-6">
                    <svg className="h-8 w-8 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-medium text-white">Video Generator</h3>
                <p className="mt-2 text-base text-gray-400">
                  Transform any topic into engaging educational videos with AI-powered content creation and narration.
                </p>
              </div>

              {/* Feature 2 - Audio Book Generator */}
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center">
                  <div className="h-16 w-16 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300 group-hover:rotate-6">
                    <svg className="h-8 w-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M9 12a1 1 0 01-1-1V8a1 1 0 011-1h1m-1 4h1m4-4v8a1 1 0 01-1 1H9.5a1 1 0 01-1-1v-1" />
                    </svg>
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">Audiobook Creator</h3>
                <p className="mt-2 text-base text-gray-500">
                  Convert textbooks and documents into high-quality audiobooks with natural-sounding AI voices.
                </p>
              </div>

              {/* Feature 3 - Book Analyzer */}
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center">
                  <div className="h-16 w-16 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300 group-hover:rotate-6">
                    <svg className="h-8 w-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">Book Analyzer</h3>
                <p className="mt-2 text-base text-gray-500">
                  Get instant summaries, key insights, and explanations from any book or academic material.
                </p>
              </div>

              {/* Feature 4 - Code Plagiarism Checker */}
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center">
                  <div className="h-16 w-16 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300 group-hover:rotate-6">
                    <svg className="h-8 w-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">Plagiarism Checker</h3>
                <p className="mt-2 text-base text-gray-500">
                  Ensure academic integrity with advanced code and text plagiarism detection powered by AI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Target Audience Section */}
      <div className="py-16 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Built for Modern Education
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Whether you're a student or educator, NeuroNet adapts to your learning journey
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* For Students */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 ml-4">For Students</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-1 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Convert study materials into engaging videos</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-1 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Listen to textbooks on-the-go with AI audiobooks</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-1 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Get instant explanations of complex topics</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-1 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Ensure originality with plagiarism detection</span>
                </li>
              </ul>
            </div>

            {/* For Teachers */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 ml-4">For Teachers</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-1 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Create interactive lesson videos in minutes</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-1 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Generate accessible content for all learners</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-1 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Analyze and explain curriculum materials</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-1 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Maintain academic integrity with AI detection</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Ready to Enhance Your Learning?
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            Join our community of learners exploring AI-powered educational tools completely free.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors duration-200 md:py-4 md:text-lg md:px-10"
            >
              Get Started Now
            </Link>
            <Link
              to="/ai-companion"
              className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200 md:py-4 md:text-lg md:px-10"
            >
              Try AI Companion
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
