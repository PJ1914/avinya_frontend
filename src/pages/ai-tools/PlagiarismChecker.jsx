import React, { useState } from 'react';
import { Search, Globe, Zap, GraduationCap } from 'lucide-react';

const PlagiarismChecker = () => {
  const [text, setText] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState(null);

  const handleCheck = async () => {
    setIsChecking(true);
    // Simulate API call
    setTimeout(() => {
      setResults({
        overallScore: 92,
        flaggedSections: [
          {
            text: "Artificial intelligence is transforming education...",
            similarity: 78,
            source: "Educational Technology Journal"
          },
          {
            text: "Machine learning algorithms can personalize...",
            similarity: 65,
            source: "AI in Education Research"
          }
        ],
        suggestions: [
          "Consider paraphrasing the flagged sections",
          "Add proper citations for referenced material",
          "Include original analysis and insights"
        ]
      });
      setIsChecking(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 p-3 sm:p-4 rounded-full">
              <Search className="text-red-600" size={36} />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            AI Plagiarism Checker
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Ensure academic integrity with our advanced AI-powered plagiarism detection. 
            Check for similarities across billions of sources and get actionable feedback.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="space-y-6">
            {/* Input Section */}
            <div>
              <label htmlFor="text" className="block text-sm font-medium text-gray-700 mb-2">
                Text to Check
              </label>
              <textarea
                id="text"
                rows={10}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="Paste your text here or upload a document..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {text.length} characters • {text.split(' ').filter(word => word.length > 0).length} words
                </p>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  Upload Document
                </button>
              </div>
            </div>

            {/* Check Options */}
            <div className="border-t pt-4">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Check Options</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center">
                  <input
                    id="web"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="web" className="ml-2 block text-sm text-gray-900">
                    Check against web sources
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="academic"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="academic" className="ml-2 block text-sm text-gray-900">
                    Check academic databases
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="books"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="books" className="ml-2 block text-sm text-gray-900">
                    Check published books
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="citations"
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="citations" className="ml-2 block text-sm text-gray-900">
                    Exclude proper citations
                  </label>
                </div>
              </div>
            </div>

            {/* Check Button */}
            <button
              onClick={handleCheck}
              disabled={!text.trim() || isChecking}
              className={`w-full py-3 px-4 rounded-md text-white font-medium transition-colors duration-200 ${
                !text.trim() || isChecking
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-primary-600 hover:bg-primary-700'
              }`}
            >
              {isChecking ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Checking for Plagiarism...
                </span>
              ) : (
                'Check for Plagiarism'
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="space-y-6">
            {/* Overall Score */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Originality Score</h2>
                <div className="relative inline-flex items-center justify-center w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-gray-200"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${results.overallScore * 3.51} 351`}
                      className={`${results.overallScore >= 80 ? 'text-green-500' : results.overallScore >= 60 ? 'text-yellow-500' : 'text-red-500'}`}
                    />
                  </svg>
                  <span className="absolute text-3xl font-bold text-gray-900">
                    {results.overallScore}%
                  </span>
                </div>
                <p className={`mt-4 text-lg font-medium ${results.overallScore >= 80 ? 'text-green-600' : results.overallScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {results.overallScore >= 80 ? 'Excellent Originality' : results.overallScore >= 60 ? 'Good with Minor Issues' : 'Needs Attention'}
                </p>
              </div>
            </div>

            {/* Flagged Sections */}
            {results.flaggedSections.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Flagged Sections</h3>
                <div className="space-y-4">
                  {results.flaggedSections.map((section, index) => (
                    <div key={index} className="border-l-4 border-red-400 bg-red-50 p-4 rounded-r-lg">
                      <div className="flex justify-between items-start mb-2">
                        <p className="font-medium text-red-800">Similar content found</p>
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                          {section.similarity}% match
                        </span>
                      </div>
                      <p className="text-gray-700 mb-2 italic">"{section.text}"</p>
                      <p className="text-sm text-gray-600">Source: {section.source}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Improvement Suggestions</h3>
              <ul className="space-y-2">
                {results.suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-700">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
              <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Comprehensive Database</h3>
            <p className="text-gray-600">Checks against billions of web pages and academic sources</p>
          </div>
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-3">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Results</h3>
            <p className="text-gray-600">Get instant feedback with detailed similarity reports</p>
          </div>
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3">
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Educational Focus</h3>
            <p className="text-gray-600">Designed specifically for academic writing and research</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlagiarismChecker;
